import { randomBytes, randomUUID } from 'node:crypto';
import { rm } from 'node:fs/promises';
import type { Request, Response } from 'express';
import path from 'node:path';
import { FileModel } from '../models/file.model';
import { deleteFile, saveFile } from '../services/storage.service';
import { generateCode } from '../services/code.service';
import { generateQR } from '../services/qr.service';
import { env } from '../config/env';

export async function uploadFile(req: Request, res: Response): Promise<void> {
    const file = req.file;
    if (!file) {
        res.status(400).json({ success: false, error: 'No file uploaded' });
        return;
    }

    const storedName = `${randomUUID()}${path.extname(file.originalname)}`;
    let moved = false;
    let saved = false;
    try {
        const code = await generateCode();
        const fileUrl = new URL(`/file/${code}`, env.CLIENT_URL).href;
        const qrCode = await generateQR(fileUrl);
        const expiresAt = new Date(Date.now() + env.FILE_TTL_HOURS * 60 * 60 * 1000);
        await saveFile(file, storedName);
        moved = true;
        const record = await FileModel.create({
            originalName: file.originalname,
            storedName,
            size: file.size,
            mimeType: file.mimetype,
            code,
            expiresAt,
            sessionHash: req.uploadSessionHash || randomBytes(32).toString('hex'),
        });
        saved = true;
        res.status(201).json({
            success: true,
            file: {
                id: record.id,
                originalName: record.original_name,
                size: Number(record.size),
                code: record.code,
                qrCode,
                expiresAt: new Date(record.expires_at).toISOString(),
            },
        });
    } catch (error) {
        console.error('Upload error:', error);
        res.status(500).json({ success: false, error: 'Upload failed' });
    } finally {
        try {
            if (!moved) await rm(file.path, { force: true });
            else if (!saved) await deleteFile(storedName);
        } catch (error) {
            console.error('Upload cleanup failed:', error);
        }
    }
}
