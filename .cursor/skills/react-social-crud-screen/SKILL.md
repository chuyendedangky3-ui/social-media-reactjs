---
name: react-social-crud-screen
description: Build consistent CRUD screens for React social-network modules using shared components, i18n, responsive layout, and robust API handling. Use when creating list/create/edit/detail pages for entities such as posts, comments, users, groups, or reports.
disable-model-invocation: false
---

# React Social CRUD Screen

## Muc tieu

Tao cac man hinh CRUD dong nhat ve bo cuc, hanh vi, va cach xu ly loi tren toan bo FE.

## Mau cau truc man hinh

1. Header + action area (title, primary action, filter/search neu can).
2. Content area:
   - danh sach + paging/sort
   - empty state co huong dan hanh dong
   - loading state
   - error state
3. Form area cho create/edit:
   - validate input
   - feedback field-level
   - submit/loading/disabled state ro rang
4. Detail modal/page neu can, giu cung style card va spacing.

## Quy tac bat buoc

- Van ban hien thi phai qua i18n.
- Uu tien component dung chung: `Button`, `Input`, `Card`, `LoadingSpinner`, `MainLayout`.
- Khong tao style moi neu class/tokens hien co da dap ung.
- API calls phai co `try/catch` va log theo context.
- Mapping du lieu len xuong API phai giu common fields va tuong thich backend schema.

## Khung xu ly API de tham khao

```ts
try {
  setLoading(true)
  const data = await apiCall(params)
  setState(data)
} catch (error) {
  logError('entity_action_failed', { error, params })
  setUiError(toUserMessage(error))
} finally {
  setLoading(false)
}
```
