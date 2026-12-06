import { useState } from "react";

export default function useLessonScore() {
    const [earned, setEarned] = useState(() => new Set<string>());

    function award(id: string) {
        setEarned((previous) => previous.has(id) ? previous : new Set([...previous, id]));
    }

    return { score: earned.size * 10, award };
}
