import type { Metadata } from "next";
import { fetchNotes } from "@/lib/api/serverApi";
import NotesClient from "./Notes.client";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const ogImageUrl =
    "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg";

type Props = {
    params: Promise<{ slug: string[] }>
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const filterLabel = slug.join(" / ");
    const title = `NoteHub — Filter: ${filterLabel}`;
    const description = `Browse notes filtered by ${filterLabel}.`;
    const url = `${siteUrl}/notes/filter/${slug.join("/")}`;

    return {
        title,
        description,
        openGraph: {
            title,
            description,
            url,
            images: [
                {
                    url: ogImageUrl,
                    width: 1200,
                    height: 630,
                    alt: "NoteHub preview",
                },
            ],
        },
    };
}

const NotePage = async ({ params }: Props) => {
    const { slug } = await params;
    const tagSlug = slug?.[0] ?? "all";
    const tag = tagSlug === "all" ? undefined : tagSlug;
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: ["notes", tag, 1, ""],
        queryFn: () => fetchNotes("", 1, tag),
    });

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <NotesClient tag={tag} />
        </HydrationBoundary>
)}

export default NotePage;
