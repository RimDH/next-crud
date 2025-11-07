import connectMongoDB from "@/libs/mongodb";
import Topic from "@/models/topic";
import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";

export async function PUT(request, { params }) {
    const { id } = await params;

    // Debug logs (remove later)
    console.log("PUT ID:", id, "Valid?", isValidObjectId(id));

    if (!id || !isValidObjectId(id)) {
        return NextResponse.json(
            { message: "Invalid topic ID format" },
            { status: 400 }
        );
    }

    const { title, description } = await request.json();

    await connectMongoDB();
    const updated = await Topic.findByIdAndUpdate(
        id,
        { title, description },
        { new: true, runValidators: true }
    );

    if (!updated) {
        return NextResponse.json({ message: "Topic not found" }, { status: 404 });
    }

    return NextResponse.json(
        { message: "Topic updated successfully", updated },
        { status: 200 }
    );
}

export async function GET(request, { params }) {
    const { id } = await params;


    // Validate ObjectId format
    if (!isValidObjectId(id)) {
        return NextResponse.json(
            { message: "Invalid topic ID format" },
            { status: 400 }
        );
    }

    await connectMongoDB();
    const topic = await Topic.findById(id); // no need for {_id: id}

    if (!topic) {
        return NextResponse.json({ message: "Topic not found" }, { status: 404 });
    }

    return NextResponse.json({ topic }, { status: 200 });
}