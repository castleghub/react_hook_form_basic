import FormWithReactHookForm from "@/components/form_with_rhf";
import FormWithReactHookFormAndZod from "@/components/form_with_rhf_zod";
import FormWithoutReactHookForm from "@/components/form_without_rhf";

export default function Home() {
  return (
    <>
      <h1 className="text-5xl text-center p-8 text-slate-500">Formulario</h1>
      <div className="text-center max-w-[750px] mx-auto">
        {/* <FormWithoutReactHookForm /> */}
        {/* <FormWithReactHookForm /> */}
        <FormWithReactHookFormAndZod />
      </div>
    </>
  );
}
