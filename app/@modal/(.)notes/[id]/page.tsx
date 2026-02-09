import NotePreviewClient from "./NotePreview.client";
import { fetchNoteById } from "@/lib/api/serverApi";
import { HydrationBoundary, QueryClient, dehydrate } from "@tanstack/react-query";

type Props = {
    params: Promise<{ id: string }>;
};

const NotePreview = async ({ params }: Props) =>  {
    const { id } = await params;
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: ["note", id],
        queryFn: () => fetchNoteById(id),
    });

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <NotePreviewClient id={id} />
        </HydrationBoundary>
    )
};

export default NotePreview;
