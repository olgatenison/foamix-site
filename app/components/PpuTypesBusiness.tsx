import { PpuTable, pourPpu } from "./PpuTypes";
import { businessSprayPpu } from "../data/business";

export default function PpuTypesBusiness() {
  return (
    <div className="space-y-14 overflow-hidden bg-blue-50 py-8 md:py-16 lg:mx-6 lg:rounded-t-[90px]">
      <div className="mx-auto mt-12 max-w-7xl border-b border-gray-200 px-6 pb-6 xl:mt-0">
        <h3 className="max-w-lg text-5xl font-semibold tracking-tight text-gray-900 text-balance wrap-break-word hyphens-auto">
          Види пінополіуретану
        </h3>

        <p className="mt-8 max-w-2xl text-lg font-medium text-gray-500 text-balance">
          Пінополіуретан — універсальний тепло- та гідроізоляційний матеріал,
          який застосовується для напилення та заливки.
          <span className="block">
            <span className="font-bold text-gray-900">
              Вибір типу залежить від щільності, умов експлуатації та типу
              об’єкта.
            </span>
          </span>
        </p>
      </div>

      <div className="flex flex-col gap-y-10">
        <PpuTable
          title="Пінополіуретан для напилення"
          description="Типи для утеплення металевих конструкцій, складів, ангарів, виробничих та комерційних приміщень."
          rows={businessSprayPpu}
        />

        <PpuTable
          title="Пінополіуретан для заливки"
          description="Ін’єкційні/ливарні системи для заповнення порожнин та форм."
          rows={pourPpu}
        />
      </div>
    </div>
  );
}
