import { ApodRepository } from "../../apod/model/ApodRepository";

// Lets the browser load the next batch without knowing the backend address.
export async function GET(request: Request) {
  const range = Object.fromEntries(new URL(request.url).searchParams);
  try {
    return Response.json(await ApodRepository.getInstance().findBatch(range));
  } catch {
    return new Response(null, { status: 502 });
  }
}
