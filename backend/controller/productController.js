import express from 'express'

export const pro=(req,res)=>{
    res.status(200).json({
        message:"all products"
    })
}