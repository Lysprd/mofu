# Security

## Report a problem

Please don’t write the details in a public issue.

Use [**Report a vulnerability**](https://github.com/Lysprd/mofu/security/advisories/new) in the *Security* tab of this page. Only you and the maintainer can read it. If you don’t see that button, open an issue that says only “I have a security report”, and we’ll find a private way to talk.

It helps to say which version you have, which system you use, and how to make the problem happen.

Mofu is made by one person, so an answer can take a few days.

## Versions

Only the [latest version](https://github.com/Lysprd/mofu/releases/latest) gets fixes.

## Is my file the real one?

The real files are only on [our releases page](https://github.com/Lysprd/mofu/releases), which also lists the SHA-256 of each one. The buttons on [the site](https://lysprd.github.io/mofu/) lead there.

- Windows, in PowerShell: `Get-FileHash .\the-file.exe`
- Mac, in Terminal: `shasum -a 256 the-file.dmg`

If the numbers don’t match, delete the file and tell us.

## My antivirus flags Mofu

That isn’t a vulnerability, but we want to know. [Use this form](https://github.com/Lysprd/mofu/issues/new?template=antivirus.yml), and keep your antivirus on.
