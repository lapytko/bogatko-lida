# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: visual-regression.spec.ts >> Cross-viewport visual comparison >> FAQ open/closed states
- Location: tests\visual-regression.spec.ts:250:3

# Error details

```
Error: browserContext.newPage: Target page, context or browser has been closed
Browser logs:

<launching> C:\Users\lapyt\AppData\Local\ms-playwright\firefox-1572\firefox\firefox.exe -no-remote -headless -profile C:\Users\lapyt\AppData\Local\Temp\playwright_firefoxdev_profile-pw7Fx4 -juggler-pipe -silent
<launched> pid=39540
[pid=39540][err] *** You are running in headless mode.
[pid=39540][err] JavaScript warning: resource://services-settings/Utils.sys.mjs, line 125: unreachable code after return statement
[pid=39540][out] 
[pid=39540][out] Juggler listening to the pipe
[pid=39540][out] Crash Annotation GraphicsCriticalError: |[0][GFX1-]: RenderCompositorSWGL failed mapping default framebuffer, no dt (t=1.77037) [GFX1-]: RenderCompositorSWGL failed mapping default framebuffer, no dt
[pid=39540][out] Crash Annotation GraphicsCriticalError: |[0][GFX1-]: RenderCompositorSWGL failed mapping default framebuffer, no dt (t=1.77037) |[1][GFX1-]: VideoBridgeParent receives IPC close with reason=AbnormalShutdown (t=2.56419) [GFX1-]: VideoBridgeParent receives IPC close with reason=AbnormalShutdown
```