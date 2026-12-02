# Publish Wastewise with GitHub Pages

The prepared site is in `docs/`. Its root `index.html` opens public ECOScan, and `.nojekyll` tells Pages to serve the files as built. The `ecoscan-starter/` and `wastewise-admin/` folders inside `docs/` must stay beside each other so navigation works in both directions.

## Preview locally

1. Open the project folder in VS Code and open a terminal.
2. Run this command to serve only the deployment folder. Keep the terminal open while testing.

   ```sh
   python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
   ```

3. Visit `http://127.0.0.1:8000/`. The Community Feed should open. Select **Wastewise Admin** in the sidebar. Look for **Unsecured demonstration environment** and open **Demo Workspace** to see the finance integrity results. In the profile menu, choose **Back to ECOScan**.
4. To test reporting, use a fictional description. Open **Take Photo** and grant Camera access when your browser asks. Select **Use my location** and grant Location access if you want to test GPS. Verify that you can review and confirm the pin and that the map has OpenStreetMap attribution. Press **Ctrl+C** in the terminal to stop the server.

## Publish when you are ready

1. Copy the complete `docs/` folder into the top level of your GitHub working copy. This workspace was prepared without a Git remote. Upload only the prepared files. Verify that `docs/.nojekyll` is included because it starts with a dot and can be hidden in file pickers.
2. Commit the prepared folder and push it to the branch you want to publish when you are ready. For example, use `main` if that is your approved branch.
3. On GitHub, open the repository. Choose **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**. Choose your branch and **/docs**, then select **Save**. [GitHub Pages publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
4. Open the link shown in **Settings → Pages** after deployment. A typical repository site uses `https://YOUR-ACCOUNT.github.io/YOUR-REPOSITORY/`. Confirm that it uses HTTPS and enable **Enforce HTTPS** if GitHub offers that setting. On a real device, repeat the camera, GPS, map, and Admin navigation checks using this URL. [GitHub Pages HTTPS](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)

## Update the published copy

Make changes in the original `ecoscan-starter/` or `wastewise-admin/` folders. Then use Node.js 22 or later from the project root to rebuild public ECOScan and refresh the prepared folder.

```sh
node prepare-pages.mjs
```

The script gathers the runtime files and approved fictional assets and adds the public Admin notice to the deployed copy. If it finds an unexpected file in `docs/`, it stops and reports the path so you can move it out before rebuilding. Preview the refreshed package before committing `docs/` again.

The Admin demo has no sign-in. Use fictional data only. The package contains built-in examples and no exported browser records. Reports created during a demo and Admin demo data remain in the current browser's storage for that site. Data saved on localhost will not appear automatically at the GitHub Pages address.
