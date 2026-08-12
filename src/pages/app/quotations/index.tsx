/* eslint-disable simple-import-sort/imports */
import { Addproduct } from "./components/addproduct";
import { SplitQuotation } from "./split";

export function Quotations() {
  return (
    <div className="pt-36">
      <Addproduct />

      <SplitQuotation />
    </div>
  );
}
