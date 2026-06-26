# GitHub PR Sticky Header Tabs (Chrome Extension)

This extension adds the pull request navigation tabs (Conversation, Commits, Checks, Files changed) into GitHub's sticky PR header while scrolling.

## Load in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select this folder: `D:\javascript-projects\github-ui-extension`

## Notes

- Works on URLs matching `https://github.com/<owner>/<repo>/pull/*`
- Handles GitHub's Turbo/PJAX navigation by re-injecting tabs when the page updates
