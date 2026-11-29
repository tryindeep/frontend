
// // error Boundaries  are client component

// 'use client'

// import { useEffect } from "react"


// export default function ErrorExampleFallbackUI({error, reset} :{
//     error : Error & {digest ? : string},
//     reset : () => void 
// }) {

//     useEffect(() => {
//         // send a report to your login service
//         console.log(error);
//     },[error]);


//   return (
//     <div>
//         <p className="text-red-600">{error.message || 'An Error Occurred '}  '</p>
//     </div>
//   )


// }


'use client' // Error boundaries must be Client Components

import { useEffect } from 'react'

export default function ErrorExampleFallbackUI({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div>
      <h2>Something went wrong!</h2>
      <button
        onClick={
          // Attempt to recover by re-fetching and re-rendering the segment
          () => retry()
        }
      >
        Try again
      </button>
    </div>
  )
}
