@echo off
setlocal enabledelayedexpansion

set API_URL=http://127.0.0.1:1337/api
set TOKEN=af3accc4748b4a7990b6aa3ddcf0bc3df5a5a572de91f10aecaeb941efb2c3b7a25501508741d23be9641354d81943f6592c9052f15ea18b0a9006e3f4bc0518e9c14b6c8e2094fd7fddced29d991bc1e26ceffcd3600d8afcc556be5ab0edef962a6cde72568d09f2b92f7348946d3da7a7ef2a249e434e562059efaa9c00f6
set IMAGES_DIR=G:\chernovik-9f79de019f99d0a609c9d5363b6926b7855871ab\bogatko-lida\frontend\assets\images

echo 🚀 Starting media upload...

REM 1. Hero image
echo 1. Uploading hero image...
for /f "tokens=*" %%a in ('curl.exe -s -X POST -H "Authorization: Bearer %TOKEN%" -F "files=@!IMAGES_DIR!\geroj.webp" %API_URL%/upload') do set HERO_RESULT=%%a
echo !HERO_RESULT!
for /f "tokens=2 delims=:" %%a in ('echo !HERO_RESULT! ^| findstr /C:"\"id\""') do set HERO_ID=%%a
set HERO_ID=!HERO_ID:,=!
set HERO_ID=!HERO_ID: }=!
echo HERO_ID=!HERO_ID!

REM 2. Master image
echo 2. Uploading master image...
for /f "tokens=*" %%a in ('curl.exe -s -X POST -H "Authorization: Bearer %TOKEN%" -F "files=@!IMAGES_DIR!\master.webp" %API_URL%/upload') do set MASTER_RESULT=%%a
for /f "tokens=2 delims=:" %%a in ('echo !MASTER_RESULT! ^| findstr /C:"\"id\""') do set MASTER_ID=%%a
set MASTER_ID=!MASTER_ID:,=!
set MASTER_ID=!MASTER_ID: }=!
echo MASTER_ID=!MASTER_ID!

REM 3. Service images
echo 3. Uploading service images...
set SERVICE_IMAGES=z-brovi.webp z-guby.webp z-veki.webp z-ispr.webp z-udal.webp z-lami.webp
for %%f in (%SERVICE_IMAGES%) do (
    echo Uploading %%f...
    for /f "tokens=*" %%a in ('curl.exe -s -X POST -H "Authorization: Bearer %TOKEN%" -F "files=@!IMAGES_DIR!\%%f" %API_URL%/upload') do set RESULT=%%a
    for /f "tokens=2 delims=:" %%a in ('echo !RESULT! ^| findstr /C:"\"id\""') do set ID=%%a
    set ID=!ID:,=!
    set ID=!ID: }=!
    echo %%f -> ID=!ID!
)

REM 4. Portfolio images
echo 4. Uploading portfolio images...
set PORTFOLIO_IMAGES=p29-do.webp p29-posle.webp p21-do.webp p21-posle.webp p25-do.webp p25-posle.webp p26-do.webp p26-posle.webp p28-do.webp p28-posle.webp
for %%f in (%PORTFOLIO_IMAGES%) do (
    echo Uploading %%f...
    for /f "tokens=*" %%a in ('curl.exe -s -X POST -H "Authorization: Bearer %TOKEN%" -F "files=@!IMAGES_DIR!\%%f" %API_URL%/upload') do set RESULT=%%a
    for /f "tokens=2 delims=:" %%a in ('echo !RESULT! ^| findstr /C:"\"id\""') do set ID=%%a
    set ID=!ID:,=!
    set ID=!ID: }=!
    echo %%f -> ID=!ID!
)

REM 5. Gallery images
echo 5. Uploading gallery images...
set GALLERY_IMAGES=g1.webp g2.webp g3.webp g4.webp g5.webp
for %%f in (%GALLERY_IMAGES%) do (
    echo Uploading %%f...
    for /f "tokens=*" %%a in ('curl.exe -s -X POST -H "Authorization: Bearer %TOKEN%" -F "files=@!IMAGES_DIR!\%%f" %API_URL%/upload') do set RESULT=%%a
    for /f "tokens=2 delims=:" %%a in ('echo !RESULT! ^| findstr /C:"\"id\""') do set ID=%%a
    set ID=!ID:,=!
    set ID=!ID: }=!
    echo %%f -> ID=!ID!
)

REM 6. OG image
echo 6. Uploading OG image...
for /f "tokens=*" %%a in ('curl.exe -s -X POST -H "Authorization: Bearer %TOKEN%" -F "files=@!IMAGES_DIR!\og.png" %API_URL%/upload') do set OG_RESULT=%%a
for /f "tokens=2 delims=:" %%a in ('echo !OG_RESULT! ^| findstr /C:"\"id\""') do set OG_ID=%%a
set OG_ID=!OG_ID:,=!
set OG_ID=!OG_ID: }=!
echo OG_ID=!OG_ID!

echo.
echo ✅ All images uploaded! Check the IDs above.
echo Now you need to associate them with content types via API PUT requests.
echo Run the associate step separately.