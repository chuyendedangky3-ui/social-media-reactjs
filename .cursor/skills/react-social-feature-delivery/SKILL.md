---
name: react-social-feature-delivery
description: Deliver ReactJS social-network features with consistent UI, i18n, mobile-first behavior, shared component reuse, API error logging, and standardized FE-BE contracts. Use when implementing or refactoring feature flows, pages, hooks, and API integration in the FE project.
disable-model-invocation: false
---

# React Social Feature Delivery

## Muc tieu

Dam bao moi tinh nang ReactJS cua du an mang xa hoi duoc xay dung nhat quan, de mo rong, va dung chuan team.

## Workflow thuc hien

1. Xac dinh nghiep vu va luong nguoi dung (list, detail, create, edit, delete, report, reaction, comment...).
2. Tim va uu tien dung lai component/layout/hook/api hien co truoc khi tao moi.
3. Tao hoac cap nhat translation key truoc khi render text UI.
4. Thiet ke giao dien theo mobile-first, sau do mo rong cho tablet/desktop.
5. Xu ly API bang `try/catch`, normalize loi, log day du context.
6. Hoan tat state day du: loading, empty, success, error, permission-denied.

## Bat buoc ky thuat

- Khong hardcode chuoi hien thi; dung i18n key.
- Khong them CSS tuy tien; uu tien class va token trong `src/styles`.
- CRUD screens phai theo bo cuc thong nhat cua du an.
- Dong bo common fields voi backend contract khi hien thi/submit du lieu.
- Dat ten ro nghia, tach nho component va hook de de test.

## Checklist truoc khi giao

- [ ] Reuse duoc cac khoi common/layout co san
- [ ] Da bo sung key cho `vi.json` va `en.json`
- [ ] Chay tot tren mobile viewport
- [ ] Co xu ly log loi va thong bao loi than thien
- [ ] Code format dung convention du an
