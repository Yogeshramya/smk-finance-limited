import ClientDetails from "@/components/Clients/ClientDetails";
import PageHeader from "@/components/PageHeader";
import { connectDB } from "@/lib/db";
import Client from "@/models/Client";
import User from "@/models/User";
import Group from "@/models/Group";
import Branch from "@/models/Branch";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import mongoose from "mongoose";

const populateFields = [
    { path: "employee", select: "_id name", model: User },
    { path: "group", select: "_id groupName employee", model: Group },
    { path: "branch", select: "_id name code", model: Branch },
];

async function getClient(id: string) {
    if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;

    try {
        await connectDB();
        void User;
        void Group;
        void Branch;

        const client = await Client.findById(id).populate(populateFields).lean();

        if (!client) return null;
        return JSON.parse(JSON.stringify(client));
    } catch (err) {
        console.error("getClient error:", err);
        return null;
    }
}

export default async function ClientViewPage({ params }: { params: Promise<{ id: string }> }) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        redirect("/login");
    }

    const { id } = await params;
    const client = await getClient(id);

    if (!client) {
        return (
            <div className="p-6 text-center text-xl text-red-600 font-semibold">
                Client not found
            </div>
        );
    }

    return (
        <div className="p-6 space-y-6 max-w-7xl mx-auto">
            <PageHeader />
            <ClientDetails client={client} />
        </div>
    );
}
