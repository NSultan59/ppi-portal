# PPI Portal - Phase A (PWA setup)

Ei folder e tomar frontend ta PWA hishebe ready kora ache. Backend (Apps Script) e kono change lagbe na.

## Folder e ki ki ache
| File | Kaj |
|---|---|
| `index.html` | Tomar frontend.txt, sathe shudhu PWA patch (manifest link, install button, service worker register). Baki code ek-i. |
| `manifest.json` | App er naam, rong, icon, full-screen mode |
| `sw.js` | Service worker. Network first, tai update dile user er app nijei notun version dhore |
| `offline.html` | Internet na thakle dekhabe |
| `icons/` | App icon (ekhon placeholder "PPI" icon, niche bola ache kibhabe bodlabe) |
| `.nojekyll` | GitHub Pages er jonno, delete korba na |

## Step 1: GitHub e upload
1. GitHub e `ppi-portal` repo kholo. Free account e GitHub Pages er jonno repo **Public** hote hobe.
2. **Add file > Upload files** e jao.
3. Zip ta PC te extract koro. Extract kora folder er **bhitorer sob file ar `icons` folder** ta drag kore drop koro (zip file ta nije upload korba na, ar `ppi-portal` folder ta diye upload korle hobe na, bhitorer jinis gulo upload korte hobe).
4. `.nojekyll` file ta hidden thake, PC te na dekhale GitHub e **Add file > Create new file** diye naam `.nojekyll` dao, content khali, tarpor Commit.
5. **Commit changes** chap.

Upload sesh hole repo er root e eta dekhte hobe: `index.html`, `manifest.json`, `sw.js`, `offline.html`, `icons/`, `.nojekyll`.

## Step 2: GitHub Pages on kora
1. Repo te **Settings > Pages**.
2. **Source**: Deploy from a branch. **Branch**: `main`, folder `/ (root)`. Save.
3. 1 theke 3 minute opekkha koro. Pages er upore link dekhabe:
   `https://TOMAR-USERNAME.github.io/ppi-portal/`

Ei link ta Phase B er jonno lagbe, lekhe rakho.

## Step 3: Test koro (Android phone, Chrome diye)
Link ta Chrome e kholo, tarpor ek ek kore dekho.

| # | Kothay ki korbe | Ki hole bujhbe thik ache |
|---|---|---|
| 1 | Link ta khulo | Portal ager moto e khulbe, header, logo, 3 ta tab sob thik. Niche kalo bar e "Install PPI Portal on your phone" dekhabe |
| 2 | **Install** chap | Chrome confirm chaibe, Install dile home screen e "PPI Portal" icon ashbe |
| 3 | Icon e tap koro | Browser er URL bar chhara full-screen e khulbe |
| 4 | **Account Login** tab: ekta valid roll + PIN dao | Dashboard ashbe, ager moto sob data |
| 5 | Logout kore app bondho koro, abar kholo | Session thakle abar login lagbe na (ager moto) |
| 6 | **Get/Forgot PIN & Reg** tab > registration form e photo upload button | Gallery/camera khulbe, upload hole preview dekhabe |
| 7 | Kono slip/receipt/result card er **Print/PDF** button | Notun print window khulbe, Print/Save as PDF option ashbe |
| 8 | Kono **JPG download** button | Phone er Downloads e image save hobe |
| 9 | PIN ba bKash number er **Copy** button | "Copied" dekhabe, kothao paste korle number ashbe |
| 10 | Phone er internet bondho kore app kholo | Portal er shell khulbe, kintu data load e error dekhabe (eta thik, data internet e lage) |

Jodi 7 ba 8 e kono problem hoy, Phase B er por amake bolo, ami thik kore dibo.

**iPhone e:** Safari te link kholo, Share button > **Add to Home Screen**. Install bar e eta likha ashbe.
**Note:** Ami nijer kache real phone e test korte pari ni, tai upor er 10 ta check tumi koro, ar kono ta fail korle ki dekhecho amake bolo.

## Update dibe kibhabe
1. GitHub e `index.html` kholo > pencil (Edit) icon.
2. Notun code paste koro > **Commit changes**.
3. 1 theke 2 minute pore GitHub Pages update hoy. User app khulle (internet thakle) nijei notun version pabe, kichu korte hobe na.

Jodi update dekha na jay: app ta puro bondho kore (recent apps theke swipe) abar kholo. Tao na hole 10 minute opekkha koro.

**Kokhon `sw.js` er version bodlate hobe:** `sw.js` er `ppi-portal-v1` ta `ppi-portal-v2` korle purono cache puro muche jay. Shadharon update e eta lagbe na, shudhu kono ajob problem hole.

## Icon bodlano
Ekhon placeholder icon ache. Institute er logo dite hole ei file gulo replace koro (same naam, same size, PNG):
- `icons/icon-192.png` (192x192)
- `icons/icon-512.png` (512x512)
- `icons/icon-maskable-512.png` (512x512, logo ta majhkhane rakho, charpashe 20% khali, Android gol/boro kore kete dey)
- `icons/apple-touch-icon.png` (180x180)
- `icons/favicon-32.png` (32x32)

## Phase B (APK)
`PHASE_B_PROMPT.md` file e ready prompt ache. Page ta live hole oi prompt onno AI ke dao.
