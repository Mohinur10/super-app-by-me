# Goal Description
Implement the requested UI updates for Profile sections (Addresses, Premium, Family), fix the Stories modal behavior in Home, remove Auth block from Favorites, and implement language changing logic locally.

## User Review Required
- **Favorites Auth**: The user requested to remove the Auth requirement for favorites. Since the backend API `/v2/favorites` returns 401 without a token, I will remove the `AuthModal` popup. If the API call fails, it will fail silently. Alternatively, I can re-introduce the `FavoritesContext` to make it work locally. I will remove the `AuthModal` for now as requested.
- **Stories**: I will map the `stories` API data to the `StoriesModal`. The user wants online store logos. Since I am forbidden from hardcoding names, I will use the `markets` API data to populate the stories circles dynamically. When clicked, it will open the `StoriesModal`.

## Proposed Changes

### `src/pages/Home.tsx`
- Update Stories section to map over `markets` data (to show store logos dynamically) or `stories` data.
- Fix the `onClick` to set `setActiveStoryIndex(index)` to open the `StoriesModal` instead of navigating to the market page.

### `src/components/ProductCard.tsx` & `src/pages/ProductDetail.tsx`
- Remove the `AuthModal` logic from the favorite button `onClick`. Just call `toggleFavorite(product.id)`.

### `src/context/LanguageContext.tsx`
- Implement a basic translation dictionary or ensure the selected language state is saved correctly so the UI can reflect changes.

### `src/pages/AddressesPage.tsx` [NEW]
- Implement the "Yetkazib berish manzillari" empty state (Image 1).
- Implement the "Yangi manzil" form (Image 2) with inputs for: Ko'cha, Uy, Xonadon, Qavat, Pod'ezd, Shahar, Viloyat, Mamlakat, Kuryerga ko'rsatma.

### `src/pages/FamilyPage.tsx` [NEW]
- Implement the "Oila" empty state (Image 4).
- Implement the "Oila yaratish" modal (Image 5) with inputs: Oila nomi, Oylik byudjet, Parhez cheklovlari.

### `src/pages/Profile.tsx`
- Link "Manzillar" menu item to `/profile/addresses`.
- Link "Obuna" menu item to `/profile/premium`.
- Link "Oila" menu item to `/profile/family`.

### `src/App.tsx`
- Register the new routes: `/profile/addresses` and `/profile/family`.

## Verification Plan
1. Check that clicking a story opens the modal instead of navigating.
2. Check that clicking a heart does not show the Auth modal.
3. Check `/profile/addresses` matches Image 1 and Add Address matches Image 2.
4. Check `/profile/premium` matches Image 3.
5. Check `/profile/family` matches Image 4 and Create Family matches Image 5.
