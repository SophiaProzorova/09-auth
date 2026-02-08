"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Props = {
    children: React.ReactNode;
};

const PublicLayout = ({ children }: Props) => {
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        router.refresh();
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLoading(false);
    }, [router]);
    
    return <>{loading ? <div>Loading...</div> : children}</>;
};

export default PublicLayout;
