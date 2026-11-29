
import { Suspense } from "react";



export default async function OptionalCatchAllRoutes({params,}: {params: Promise<{ slug?: string[] }>}) {

  const { slug } = await params;

  console.log("Slug", slug);
  
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div>
        Optional catch all routes
      </div>
    </Suspense>
  );
}
