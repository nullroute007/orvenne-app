$ErrorActionPreference = 'Stop'
$Root = (Get-Location).Path
if (-not (Test-Path "$Root\node_modules\next")) { throw "orvenne-app folder ke andar chalayein." }

$Files = @'
src/app/not-found.tsx src/app/error.tsx src/app/loading.tsx src/app/sitemap.ts src/app/robots.ts
src/app/opengraph-image.tsx src/app/twitter-image.tsx
src/app/(shop)/layout.tsx src/app/(shop)/page.tsx
src/app/(shop)/apparel/page.tsx src/app/(shop)/eyewear/page.tsx src/app/(shop)/footwear/page.tsx
src/app/(shop)/lookbook/page.tsx src/app/(shop)/archive/page.tsx
src/app/(shop)/lookbook/[slug]/page.tsx src/app/(shop)/lookbook/[slug]/opengraph-image.tsx
src/app/(shop)/product/[slug]/page.tsx src/app/(shop)/product/[slug]/opengraph-image.tsx
src/app/checkout/page.tsx src/app/checkout/success/page.tsx src/app/checkout/cancelled/page.tsx
src/app/api/webhooks/safepay/route.ts src/app/api/webhooks/payfast/route.ts
src/components/layout/header.tsx src/components/layout/footer.tsx src/components/layout/mega-menu.tsx src/components/layout/search-sheet.tsx
src/components/icons/logo-mark.tsx
src/components/orbit/orbit-hero.tsx src/components/orbit/model-plane.tsx
src/components/product/product-card.tsx src/components/product/fabric-zoom-lens.tsx src/components/product/size-guide-drawer.tsx
src/components/product/sole-sequence.tsx src/components/product/product-drawer.tsx
src/components/eyewear/eyewear-inspector.tsx src/components/eyewear/lens-tint-toggle.tsx
src/components/campaign/campaign-film.tsx src/components/campaign/lookbook-grid.tsx
src/components/cart/cart-drawer.tsx src/components/checkout/checkout-form.tsx
src/components/motion/smooth-scroll.tsx src/components/motion/split-reveal.tsx src/components/motion/cursor-pill.tsx
src/config/seo.ts src/lib/webgl-loader.ts src/lib/db/client.ts src/lib/db/server.ts
src/lib/actions/cart.ts src/lib/actions/checkout.ts
src/lib/payments/provider.ts src/lib/payments/cod.ts src/lib/payments/safepay.ts src/lib/payments/payfast.ts
src/store/cart.ts src/types/product.ts src/types/order.ts src/workers/asset-decoder.worker.ts
supabase/migrations/0001_init.sql public/looks/.gitkeep public/products/.gitkeep public/models/.gitkeep public/video/.gitkeep
'@ -split '\s+' | Where-Object { $_ }

foreach ($Rel in $Files) {
    $Full = Join-Path $Root $Rel.Replace('/', '\')
    if ([IO.File]::Exists($Full) -and (New-Object IO.FileInfo $Full).Length -gt 0) { continue }
    [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($Full)) | Out-Null
    $Leaf = $Rel.Split('/')[-1]
    $Body = switch -Regex ($Leaf) {
        '^(page|not-found)\.tsx$' { "export default function Page() {`n  return <main className=`"min-h-screen px-4 pt-32 md:px-12`">Coming soon</main>;`n}"; break }
        '^layout\.tsx$' { "export default function Layout({ children }: { children: React.ReactNode }) {`n  return <>{children}</>;`n}"; break }
        '^error\.tsx$' { "`"use client`";`nexport default function ErrorPage({ reset }: { reset: () => void }) {`n  return <button onClick={reset}>Try again</button>;`n}"; break }
        'image\.tsx$' { "import { ImageResponse } from `"next/og`";`nexport const size = { width: 1200, height: 630 };`nexport const contentType = `"image/png`";`nexport default function Image() {`n  return new ImageResponse(<div style={{ display: `"flex`" }}>ORVENNE</div>, size);`n}"; break }
        '^sitemap\.ts$' { "export default function sitemap() {`n  return [];`n}"; break }
        '^robots\.ts$' { "export default function robots() {`n  return { rules: { userAgent: `"*`", allow: `"/`" } };`n}"; break }
        '^route\.ts$' { "export async function POST() {`n  return new Response(`"Not implemented`", { status: 501 });`n}"; break }
        '\.tsx$' { "export default function Component() {`n  return null;`n}"; break }
        '\.ts$' { "export {};"; break }
        default { "" }
    }
    [IO.File]::WriteAllText($Full, $Body)
}
if (Test-Path "$Root\src\app\page.tsx") { Move-Item "$Root\src\app\page.tsx" "$Root\src\app\page.tsx.bak" -Force }
Write-Host "Scaffold complete" -ForegroundColor Green