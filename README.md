# Cookies Calculator

A snapshot of [Patsy's Cookies Calculator](https://coderpatsy.bitbucket.io/cookies/cookies.html), for Cookie Clicker version 2.052. This is a copy of the publicly served files, not a fork of the original source repository, so it does not include that repository's history.

Once deployed, the calculator is available at [tildenwinston.github.io/cookies-calculator/](https://tildenwinston.github.io/cookies-calculator/). GitHub Actions deploys the site on pushes to `main` and can also be run manually. In the repository's **Settings > Pages**, set the build and deployment source to **GitHub Actions**.

To run it locally, serve this directory as a static website and open `/cookies/cookies.html`. For example:

```shell
python -m http.server 8000
```

Then visit `http://localhost:8000/cookies/cookies.html`. The library paths in the HTML were changed to relative paths so the site also works under a URL prefix.

In the Prestige tab, enable a permanent upgrade slot and choose its upgrade under **Permanent upgrade assignments**. Choosing an upgrade enables it; changing or clearing the assignment disables the previous upgrade unless another slot uses it. Assignments are included in calculator saves and imported from Cookie Clicker saves. Born again mode ignores them.

**Import save** and **Import save from file** accept both desktop exports and mobile base64-encoded JSON exports, including `.txt` files. The calculator starts in desktop mode; **Mobile mode** can be selected manually and is selected automatically when a mobile save is imported. Importing a desktop save switches back to desktop mode. Calculator saves retain the selected mode.

Mobile mode uses the supplied mobile version 8 production and pricing formulas, including mobile-specific cursor upgrades, cookies, power clicks, buffs and wrinklers. Mobile imports restore buildings, cookies, prestige, upgrades and achievements, permanent slots, season, dragon auras, active wrinkler count, and production/click buffs. Desktop-only building levels, minigames, sugar lumps, and heralds are reset. Purchase predictions include observable achievements and upgrades unlocked by a hypothetical purchase. Wrinkler ambergris is available as a priced mobile purchase recommendation and can also be toggled manually. Mobile mode lists imported buffs with individual removal controls; saved durations are snapshots and do not expire automatically in the calculator.

Use **Convert to desktop save** in mobile mode or **Convert to mobile save** in desktop mode to download a game save in the other format. Conversion keeps shared state where possible and warns about state that was reset or omitted, including building levels, minigames, sugar lumps, heralds, unavailable upgrades or achievements, and unrepresentable buffs.

The mobile achievement list and milk count use the v8 achievement set. Achievements based on observable buildings, upgrades, unbuffed CpS, cookies baked, and Santa level are awarded automatically and included in purchase predictions. Historical achievements requiring untracked counters or events remain as imported or manually selected.

Use **Export calculator state to file** to download the current calculator state as timestamped JSON, and **Import calculator state from file** to restore it and replace the browser's calculator save. These files are separate from Cookie Clicker game saves.

To run the save-import regression checks automatically, install Google Chrome or Chromium and run `python3 cookies/tests/run_browser_tests.py`. The same browser checks run on pushes and pull requests. To inspect the results manually, serve the site and open `/cookies/tests/save-import.html`.

The original author states that the code is MIT-licensed; see [license.txt](license.txt). Cookie Clicker and its artwork belong to their respective owners; third-party libraries retain their own notices.
