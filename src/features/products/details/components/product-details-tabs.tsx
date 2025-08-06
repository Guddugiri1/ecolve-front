import CustomTabs, { TabItem } from "@/components/global/CustomTabs";
import ProductDescriptionTab from "./product-description";

export default function ProductDetailsTabs() {
    const tabs: TabItem[] = [
        {
            label: "Description",
            value: "description",
            content:<ProductDescriptionTab/>
        },
        {
            label: "Features",
            value: "features",
            content: <div>Features</div>
        },
    ]
    return (
        <div className="w-full py-10">
            <CustomTabs
                tabs={tabs}
                defaultValue={tabs[0].value}
                className=""
            />
        </div>
    )
}
