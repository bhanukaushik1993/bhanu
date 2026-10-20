# Deploying bhanu.digital to Namecheap

Every push to `main` builds the site and uploads it to Namecheap over FTPS. The workflow is `.github/workflows/deploy.yml`.

## What the workflow does

1. Runs on a push to `main`, or by hand from **Actions > Deploy to Namecheap > Run workflow**.
2. Installs dependencies (`npm ci`), type checks, lints and builds the site as plain files with `STATIC_EXPORT=1 npm run build`. The output goes to `out/`.
3. Checks the build: `index.html`, `404.html` and `.htaccess` must exist, and no Supabase secret key may appear anywhere in it.
4. Uploads only `out/` with `SamKirkland/FTP-Deploy-Action` over FTPS on port 21.
   - Only changed files are sent. The action keeps a small `.ftp-deploy-sync-state.json` file on the server to track what it uploaded.
   - Clean-slate mode is off. Files the workflow never uploaded (other folders, email settings, `cgi-bin`, `.well-known`) are never touched.
5. **Dry run until you switch it on.** Until the repository variable `NAMECHEAP_DEPLOY_LIVE` is `true`, the action connects and lists what it would upload, but uploads nothing.

Why plain files: Namecheap shared hosting can't run a Node.js server. This site doesn't need one. Its only dynamic part, the lead form, talks to Supabase directly from the browser.

## 1. Namecheap (cPanel)

1. **Back up the current site.** Go to File Manager, select everything in `public_html`, and choose Compress. Download the zip.
2. **Check the existing `.htaccess`.** If `public_html` already has a `.htaccess`, open it. Look for lines cPanel added, such as a PHP version handler or AutoSSL rules. The site's own `public/.htaccess` will replace it on the first live deploy. Copy any lines you need into `public/.htaccess` first.
3. **Find the document root.** Go to Domains and note the folder for bhanu.digital. It's usually `/home/<cpanel-user>/public_html`, or a folder like `/home/<cpanel-user>/bhanu.digital` for an addon domain.
4. **Create a deploy-only FTP account.**
   1. Go to FTP Accounts > Add FTP Account and use a name like `deploy`.
   2. Set **Directory** to the document root from step 3, and use a strong password.
   3. This keeps the account inside the website folder. The workflow can then use `./` as its target.
5. **Get the server name.** Go to FTP Accounts, find the new account, and open Configure FTP Client.
   - Use the **FTP Server** value shown there.
   - For FTPS, the server's own host name (for example `server123.web-hosting.com`) usually matches the certificate better than `ftp.bhanu.digital`.
6. **HTTPS.** Go to SSL/TLS Status and make sure bhanu.digital and www.bhanu.digital show as secured by AutoSSL. Run AutoSSL if they don't. Once https://bhanu.digital loads cleanly, remove the `#` from the three HTTPS lines in `public/.htaccess`. Commit that change, and from then on every visit is sent to HTTPS.

## 2. GitHub settings (repository bhanukaushik1993/bhanu)

**Secrets.** Go to Settings > Secrets and variables > Actions > Secrets > New repository secret.

| Name | Value |
| --- | --- |
| `NAMECHEAP_FTP_SERVER` | The FTP Server from Namecheap step 5 (host name only, no `ftp://`) |
| `NAMECHEAP_FTP_USERNAME` | The full FTP user name, for example `deploy@bhanu.digital` |
| `NAMECHEAP_FTP_PASSWORD` | That account's password |

**Variables.** Use the same page, on the Variables tab.

| Name | Value | When |
| --- | --- | --- |
| `NAMECHEAP_DEPLOY_LIVE` | `true` | Only after a dry run looks right. Leave it unset at first. |
| `NAMECHEAP_FTP_SERVER_DIR` | for example `public_html/` (must end in `/`) | Only if the FTP account does **not** open straight into the website folder. Leave it unset if you followed Namecheap step 4. |

**Approve each deploy (recommended).**
1. Go to Settings > Environments > `production`. It appears after the first run, or you can create it yourself.
2. Add yourself under **Required reviewers**.
3. Under **Deployment branches**, choose Selected branches and add `main`.
4. Each run then waits for you to click Approve before it uploads.

**Protect `main` (recommended).** Go to Settings > Branches > Add rule for `main`. Turn on "Require a pull request before merging" and "Require approvals", so only approved changes reach production.

## 3. First run: dry run

1. Go to Actions > Deploy to Namecheap > Run workflow on `main`.
2. Open the run. The build steps should pass.
3. In **Upload to Namecheap (FTPS)**, check these:
   - It connects without a login or certificate error.
   - It lists the files it would upload (about 140, around 7 MB), with nothing uploaded.
4. To double-check the target folder, connect to the same FTP account with FileZilla. It should open in the folder that holds your current site (you'll see `public_html` content such as `index.html` or `.well-known`).

If the connection fails, see Troubleshooting below.

## 4. Go live

1. Set the variable `NAMECHEAP_DEPLOY_LIVE` to `true`.
2. Run the workflow again, or push to `main`.
3. From now on, every push to `main` deploys, after your approval if you set up required reviewers.

To run a one-off dry run later, start the workflow by hand and tick **Dry run only**.

## 5. Confirm a deploy worked

- The run is green, and the upload step lists the files it sent.
- `.ftp-deploy-sync-state.json` now sits in the website folder (cPanel File Manager, with hidden files shown).
- https://bhanu.digital shows the new version. Hard-refresh it with Ctrl+Shift+R or Cmd+Shift+R.
- Open https://bhanu.digital/about/ directly and refresh it. It should load, not show a 404.
- Visit a made-up address such as https://bhanu.digital/nope. You should see the site's own "This page didn't convert" page.
- Send a test lead through **Connect with me**. It should appear in Supabase under Table Editor > `leads`.

## Supabase and environment variables

- The site needs no `.env` file and none is committed. `.gitignore` already excludes `.env*.local`.
- The lead form uses the Supabase project URL and the **publishable** key in `src/content/lead-form.ts`. That key is meant to be public. Row level security on the `leads` table only lets it insert rows. It can't read, change or delete any.
- Never add the `service_role` or `sb_secret_...` key to the site or to these workflow secrets. The build check fails the deploy if one ever appears in the output.

## Rolling back

- Fastest: in Actions, open the last good "Deploy to Namecheap" run and choose **Re-run all jobs**. It rebuilds and uploads that older commit.
- Or revert the bad commit on `main`. The push deploys the fix.

## Troubleshooting

- **Login fails (530).** Check the user name is the full `name@bhanu.digital`, then reset the password in cPanel and update the secret.
- **Certificate or TLS error.** Use the server host name from Configure FTP Client, not `ftp.bhanu.digital`. As a last resort only, add `security: loose` to the upload step.
- **Files land in the wrong folder.** Set `NAMECHEAP_FTP_SERVER_DIR`, or point the FTP account's Directory at the document root.
- **Timeouts.** Shared hosting sometimes limits connections. Re-run the job; only files that are still missing get uploaded.
