import { revalidatePath } from "next/cache";

const scheduled: ExportedHandlerScheduledHandler<CloudflareEnv> = async () => {
    revalidatePath("/hoge");
};

export default {
    scheduled,
} satisfies ExportedHandler<CloudflareEnv>;
