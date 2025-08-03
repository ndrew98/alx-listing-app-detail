import { PROPERTYLISTINGSAMPLE } from "@/constants/index";
import { useRouter } from "next/router";
import PropertyDetail from "@/components/property/PropertyDetail";
import Layout from "@/components/layouts/Layout";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;
  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

  if (!property)
    return (
      <Layout>
        <div className="container mx-auto p-6">
          <p className="text-center text-gray-600">Property not found</p>
        </div>
      </Layout>
    );

  return (
    <Layout>
      <PropertyDetail property={property} />
    </Layout>
  );
}
