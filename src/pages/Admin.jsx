import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast } from "sonner";

import useGetAllProducts from "../hooks/useGetAllProducts";
import useDeleteProduct from "../hooks/useDeleteProduct";
import usePutProduct from "../hooks/usePutProduct";
import usePostAddProduct from "../hooks/usePostAddProduct";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const editSchema = yup.object().shape({
  title: yup.string().required("عنوان الزامی است"),
  price: yup
    .number()
    .typeError("قیمت باید عدد باشد")
    .required("قیمت الزامی است"),
});

const addSchema = yup.object().shape({
  title: yup.string().required("عنوان الزامی است"),
  price: yup
    .number()
    .typeError("قیمت باید عدد باشد")
    .required("قیمت الزامی است"),
});

export default function Admin() {
  const { data } = useGetAllProducts();

  const { mutateAsync: deleteMutate, isPending: deletePending } =
    useDeleteProduct();
  const { mutateAsync: updateMutate, isPending: updatePending } =
    usePutProduct();
  const { mutateAsync: addMutate, isPending: addPending } = usePostAddProduct();

  const [editOpen, setEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const {
    register: registerEdit,
    handleSubmit: handleSubmitEdit,
    reset: resetEdit,
    formState: { errors: editErrors },
  } = useForm({
    resolver: yupResolver(editSchema),
    mode: "onBlur",
  });

  useEffect(() => {
    if (editingProduct) {
      resetEdit({
        title: editingProduct.title ?? "",
        price: editingProduct.price ?? "",
      });
    }
  }, [editingProduct, resetEdit]);

  const {
    register: registerAdd,
    handleSubmit: handleSubmitAdd,
    reset: resetAdd,
    formState: { errors: addErrors },
  } = useForm({
    resolver: yupResolver(addSchema),
    mode: "onBlur",
    defaultValues: { title: "", price: "" },
  });

  async function deleteFn(product) {
    try {
      await deleteMutate(product.id);
      toast.success("حذف شد ✅");
    } catch {
      toast.error("خطا در حذف ❌");
    }
  }

  function openEdit(product) {
    setEditingProduct(product);
    setEditOpen(true);
  }

  async function onEditSubmit(values) {
    if (!editingProduct?.id) return;

    try {
      await updateMutate({
        productId: editingProduct.id,
        productData: { title: values.title, price: Number(values.price) },
      });

      toast.success("آپدیت شد ✅");
      setEditOpen(false);
      setEditingProduct(null);
    } catch {
      toast.error("خطا در آپدیت ❌");
    }
  }

  async function onAddSubmit(values) {
    try {
      await addMutate(
        { title: values.title, price: Number(values.price) },
        { onSuccess: () => toast.success("افزودن کالا با موفقیت انجام شد ✅") },
      );

      resetAdd({ title: "", price: "" });
    } catch {
      toast.error("خطا در افزودن ❌");
    }
  }

  const accentBtn =
    "bg-orange-500 hover:bg-orange-400 text-white shadow-[0_18px_45px_rgba(249,115,22,0.20)]";
  const softCard =
    "rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl";
  const inputBase =
    "bg-white/[0.04] border-white/10 text-white placeholder:text-white/30 focus:border-orange-500/60 focus:ring-2 focus:ring-orange-500/20";

  return (
    <div className="min-h-screen bg-[#070A10] text-white" dir="rtl">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[#070A10]" />
        <div className="absolute inset-0 opacity-[0.10] bg-[linear-gradient(to_right,rgba(255,255,255,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.14)_1px,transparent_1px)] bg-size-[48px_48px]" />
        <div className="absolute -top-48 -right-48 h-140 w-140 rounded-full bg-orange-500/18 blur-[150px]" />
        <div className="absolute -bottom-56 -left-56 h-140 w-140 rounded-full bg-amber-500/10 blur-[170px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/60">
              پنل مدیریت
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 shadow-[0_0_18px_rgba(249,115,22,0.55)]" />
            </div>

            <h1 className="mt-3 text-2xl md:text-3xl font-extrabold text-white">
              پنل ادمین
            </h1>
            <p className="mt-1 text-sm text-white/55">
              مدیریت محصولات: افزودن، ویرایش و حذف
            </p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className={accentBtn}>افزودن محصول</Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-sm bg-[#0B0F17] text-white border border-white/10">
              <DialogHeader>
                <DialogTitle className="text-white">افزودن محصول</DialogTitle>
                <DialogDescription className="text-white/60">
                  اطلاعات محصول جدید را وارد کنید.
                </DialogDescription>
              </DialogHeader>

              <form
                onSubmit={handleSubmitAdd(onAddSubmit)}
                className="space-y-4"
              >
                <FieldGroup>
                  <Field>
                    <Label htmlFor="add-title" className="text-white/80">
                      عنوان
                    </Label>
                    <Input
                      id="add-title"
                      className={inputBase}
                      {...registerAdd("title")}
                    />
                    {addErrors.title && (
                      <p className="text-xs text-rose-400 mt-1">
                        {addErrors.title.message}
                      </p>
                    )}
                  </Field>

                  <Field>
                    <Label htmlFor="add-price" className="text-white/80">
                      قیمت
                    </Label>
                    <Input
                      id="add-price"
                      type="number"
                      className={inputBase}
                      {...registerAdd("price")}
                    />
                    {addErrors.price && (
                      <p className="text-xs text-rose-400 mt-1">
                        {addErrors.price.message}
                      </p>
                    )}
                  </Field>
                </FieldGroup>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="border-white/15 text-white hover:bg-white/10 hover:text-white"
                    >
                      انصراف
                    </Button>
                  </DialogClose>

                  <Button
                    type="submit"
                    disabled={addPending}
                    className={accentBtn}
                  >
                    {addPending ? "در حال افزودن..." : "ثبت"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Table Card */}
        <div className={`${softCard} overflow-hidden`}>
          <div className="px-5 py-4 border-b border-white/10 bg-white/2">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-white">
                لیست محصولات
              </div>
              <div className="text-xs text-white/45">
                {Array.isArray(data) ? `${data.length} محصول` : "—"}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-180">
              <thead className="bg-white/2">
                <tr className="text-right text-xs md:text-sm text-white/60">
                  <th className="p-4 font-bold">ID</th>
                  <th className="p-4 font-bold">عنوان</th>
                  <th className="p-4 font-bold">قیمت</th>
                  <th className="p-4 font-bold">تصویر</th>
                  <th className="p-4 font-bold">عملیات</th>
                </tr>
              </thead>

              <tbody>
                {data?.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t border-white/10 hover:bg-white/2 transition"
                  >
                    <td className="p-4 text-sm text-white/80">{product.id}</td>

                    <td className="p-4">
                      <div className="text-sm text-white font-semibold line-clamp-1">
                        {product.title}
                      </div>
                      <div className="mt-1 text-xs text-white/45 line-clamp-1">
                        {product.category}
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/3 px-3 py-1 text-xs text-white/80">
                        ${Number(product.price || 0).toFixed(0)}
                      </span>
                    </td>

                    <td className="p-4">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-14 w-14 object-contain rounded-xl border border-white/10 bg-white p-2"
                      />
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <Button
                          disabled={deletePending}
                          className="bg-rose-600 hover:bg-rose-500 text-white"
                          onClick={() => deleteFn(product)}
                        >
                          حذف
                        </Button>

                        <Button
                          variant="outline"
                          className="border-orange-500/40 text-orange-300 hover:bg-orange-500/10 hover:text-orange-200 hover:border-orange-400"
                          onClick={() => openEdit(product)}
                        >
                          ویرایش
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}

                {!data?.length && (
                  <tr>
                    <td
                      colSpan={5}
                      className="p-10 text-center text-white/50 text-sm"
                    >
                      محصولی برای نمایش وجود ندارد.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <Dialog open={editOpen} onOpenChange={setEditOpen}>
          <DialogContent className="sm:max-w-sm bg-[#0B0F17] text-white border border-white/10">
            <DialogHeader>
              <DialogTitle className="text-white">ویرایش محصول</DialogTitle>
              <DialogDescription className="text-white/60">
                اطلاعات را تغییر دهید و ذخیره کنید.
              </DialogDescription>
            </DialogHeader>

            <form
              onSubmit={handleSubmitEdit(onEditSubmit)}
              className="space-y-4"
            >
              <FieldGroup>
                <Field>
                  <Label htmlFor="edit-title" className="text-white/80">
                    عنوان
                  </Label>
                  <Input
                    id="edit-title"
                    className={inputBase}
                    {...registerEdit("title")}
                  />
                  {editErrors.title && (
                    <p className="text-xs text-rose-400 mt-1">
                      {editErrors.title.message}
                    </p>
                  )}
                </Field>

                <Field>
                  <Label htmlFor="edit-price" className="text-white/80">
                    قیمت
                  </Label>
                  <Input
                    id="edit-price"
                    type="number"
                    className={inputBase}
                    {...registerEdit("price")}
                  />
                  {editErrors.price && (
                    <p className="text-xs text-rose-400 mt-1">
                      {editErrors.price.message}
                    </p>
                  )}
                </Field>
              </FieldGroup>

              <DialogFooter>
                <DialogClose asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-white/15 text-white hover:bg-white/10 hover:text-white"
                  >
                    انصراف
                  </Button>
                </DialogClose>

                <Button
                  type="submit"
                  disabled={updatePending}
                  className={accentBtn}
                >
                  {updatePending ? "در حال ذخیره..." : "ذخیره تغییرات"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
