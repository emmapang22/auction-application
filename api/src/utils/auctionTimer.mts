import { ItemModel } from "../models/itemSchema.mjs";

export const startAuctionTimer = () => {
    setInterval (async () => {
        try {
            const items = await ItemModel.find({
                status: { $in: ["pending", "active"] },
            });

            for (const item of items) {
                const now = Date.now();
                const start = new Date(item.startDate).getTime();
                const end = new Date(item.endDate).getTime();

                // Starta auktionen
                if (item.status === "pending" && now >= start) {
                    item.status = "active";
                    item.endDate = new Date(Date.now() + 20000);
                    await item.save();

                    console.log("Auktionen startad:", item._id);
                    continue;
                }

                // nedräkning 
                if (item.status === "active") {
                    const secondsLeft = Math.max(0, Math.ceil((end - now) / 1000));

                    console.log(
                        "Auktion",
                        item._id,
                        "Sekunder kvar:",
                        secondsLeft
                    );

                    // Avslut
                    if (now >= end) {
                        item.status = "ended";
                        await item.save();

                        console.log("Auktionen är avslutad", item._id);
                    }
                }
            }
        } catch (error) {
            console.error("Fel på timern", error);
        }
    }, 1000);
};