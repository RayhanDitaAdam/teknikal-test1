import prisma from "../../prisma/client"
import { Request, Response } from "express";

export const getAllTask = async(req: Request, res : Response)  => {
    try{
        const task = await prisma.task.findMany()
        res.status(201).json({
            success : true,
            message : "Successfully fetch all task",
            task
        })
    } catch(error : any) {
        res.status(500).json({
            success : false,
            message : "Failed to fetch all task on server or service",
            error : error.message
        })
    }
}

export const getTaskById = async(req : Request, res : Response) => {
    try{
        const {id} = req.params;
        const task = await prisma.task.findUnique({
            where : {id : Number(id)}
        })
        if (!task) {
            return res.status(404).json({
                success: false,
                message : "Task with spesification id not found",
            })
        }
        res.status(200).json({
            success : true,
            message : "Success fetch task with spesification id",
            data : task
        })
    } catch(error :  any) {
        res.status(500).json({
            success : false,
            message : "Failed fetch task with spesification id, on server or service",
            error : error.message
    })
    }
}

export const createTask = async(req : Request, res : Response) => {
    try {
        const {title, status, deskripsi} = req.body;
       const newTask = await prisma.task.createMany({
        data: {
    title,
    status,
    deskripsi,
    createdAt : new Date(),
    updatedAt : new Date()
  },
});
        res.status(200).json({
            success : true, 
            message : "Success create new task",
            data : {newTask : title}
        })
    } catch(error : any) {
        res.status(500).json({
            success : false,
            message :"Failed to create new task, on server or services",
            error : error.message
        })
    }
}

export const updateTask = async(req : Request, res : Response) => {
    try{
        const {id} = req.params;
        const {title, status} = req.body;
        const task = await prisma.task.update({
            where : {id : Number(id)}, data : {title, status, updatedAt : new Date()}
        })
        if (!task) {
            return res.status(404).json({
                success : false,
                message : "Task not found"
            })
        }
        res.status(200).json({
            success : true,
            message : "Success add update task",
            data : task
        })
    } catch(error : any) {
        res.status(500).json({
            success : false,
            message : "Failed update task on server or service",
            error : error.message
        })
    }
}

export const deleteTask = async(req : Request, res : Response) => {
    try {
        const {id} = req.params;
        const existingTask = await prisma.task.findUnique({
            where : {id : Number(id)}
        })
        if(!existingTask) {
            return res.status(404).json({
                success : false,
                message : "Task with spesification id not found"
            })
        }
        await prisma.task.delete({
            where: {id : Number(id)}
        })
        res.status(200).json({
            success : true,
            message : "Success delete task"
        })
    } catch (error : any) {
        res.status(500).json({
            success : false,
            message : "Failed delete task on server or service"
        })
    }
};