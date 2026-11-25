# Cookies Calculator

A snapshot of [Patsy's Cookies Calculator](https://coderpatsy.bitbucket.io/cookies/cookies.html), for Cookie Clicker version 2.052. This is a copy of the publicly served files, not a fork of the original source repository, so it does not include that repository's history.

To run it locally, serve this directory as a static website and open `/cookies/cookies.html`. For example:

```shell
python -m http.server 8000
```

Then visit `http://localhost:8000/cookies/cookies.html`. The library paths in the HTML were changed to relative paths so the site also works under a URL prefix.

In the Prestige tab, enable a permanent upgrade slot and choose its upgrade under **Permanent upgrade assignments**. Choosing an upgrade enables it; changing or clearing the assignment disables the previous upgrade unless another slot uses it. Assignments are included in calculator saves and imported from Cookie Clicker saves. Born again mode ignores them.

Use **Export calculator state to file** to download the current calculator state as JSON, and **Import calculator state from file** to restore it and replace the browser's calculator save. These files are separate from Cookie Clicker game saves.

The original author states that the code is MIT-licensed; see [license.txt](license.txt). Cookie Clicker and its artwork belong to their respective owners; third-party libraries retain their own notices.
