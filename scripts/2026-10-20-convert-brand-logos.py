import sys, json, glob, os
from PIL import Image
import numpy as np
inp, rast, out = sys.argv[1:4]
LIGHT = {"bml-munjal-university","doon-business-school","ramaiah-university","wpu-goa","dit-university","growthtrack","ims-ghaziabad"}
CROP = {"navrachana-university": (0,0,0.62,1), "nirma-institute-of-law": (0.04,0.04,0.96,0.80), "nirma-institute-of-management": (0.04,0.04,0.96,0.80)}
# Ignore pale backgrounds (e.g. a beige panel) below this darkness.
CUT = {"nirma-institute-of-law": 0.25, "nirma-institute-of-management": 0.25}
INK = (17,18,16)
res = {}
srcs = {}
for f in [g for d in inp.split(',') for g in glob.glob(d+'/*')]:
    slug = os.path.splitext(os.path.basename(f))[0]
    if f.endswith('.svg'): f = next(p for p in [os.path.join(r, slug+'.png') for r in rast.split(',')] if os.path.exists(p))
    srcs[slug]=f
for slug,f in sorted(srcs.items()):
    im = Image.open(f).convert('RGBA')
    if slug in CROP:
        x0,y0,x1,y1 = CROP[slug]; w,h = im.size; im = im.crop((int(x0*w),int(y0*h),int(x1*w),int(y1*h)))
    # upscale small rasters for cleaner output
    if im.height < 300:
        k = 300/im.height; im = im.resize((round(im.width*k), 300), Image.LANCZOS)
    a = np.asarray(im).astype(float)/255
    rgb, al = a[...,:3], a[...,3]
    L = 0.2126*rgb[...,0]+0.7152*rgb[...,1]+0.0722*rgb[...,2]
    t = L if slug in LIGHT else 1-L
    if slug in CUT: t = np.clip((t-CUT[slug])/(1-CUT[slug]),0,1)
    o = al*t
    nz = o[o>0.05]
    hi = np.percentile(nz, 90) if nz.size else 1
    o = np.clip(o/max(hi,1e-3),0,1)**0.85
    o[o<0.06]=0
    ys,xs = np.nonzero(o>0.06)
    o = o[ys.min():ys.max()+1, xs.min():xs.max()+1]
    h,w = o.shape
    arr = np.zeros((h,w,4),dtype=np.uint8); arr[...,0],arr[...,1],arr[...,2]=INK; arr[...,3]=(o*255).round()
    img = Image.fromarray(arr,'RGBA')
    # export at 2x of display; display box by equal visual area
    aspect = w/h
    area = 5200  # px^2 at 1x
    dh = (area/aspect)**0.5; dw = dh*aspect
    if dw > 150: dw, dh = 150, 150/aspect
    if dh > 64: dh, dw = 64, 64*aspect
    ow, oh = round(dw*2), round(dh*2)
    img = img.resize((ow,oh), Image.LANCZOS)
    p = os.path.join(out, slug+'.webp'); img.save(p, 'WEBP', quality=90, method=6)
    res[slug] = {"w": round(dw), "h": round(dh), "bytes": os.path.getsize(p)}
json.dump(res, open(os.path.join(out,'..','brand-logos.json') if False else sys.argv[4],'w'), indent=1)
print(json.dumps(res))
