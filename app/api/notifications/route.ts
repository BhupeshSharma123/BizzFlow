import { NextResponse } from "next/server";import { auth } from "@/auth";import { prisma } from "@/lib/prisma";
export async function GET(){const s=await auth();if(!s?.user.businessId)return NextResponse.json({error:"Unauthorized"},{status:401});return NextResponse.json(await prisma.notification.findMany({where:{businessId:s.user.businessId},orderBy:{createdAt:"desc"}}))}
