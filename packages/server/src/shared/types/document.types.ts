import { BaseEntity, UUID } from './common.types';

export interface Document extends BaseEntity {
  entityType: string;
  entityId: UUID;
  category: string;  // TILBUD, FAKTURA, KONTRAKT, etc.
  currentVersion: number;
  versions: DocumentVersion[];
}

export interface DocumentVersion {
  id: UUID;
  documentId: UUID;
  versionNo: number;
  fileName: string;
  fileSize: number;
  mimeType: string;
  storageKey: string;
  checksumSha256: string;
  createdBy: UUID;
  createdAt: string;
}

export interface GenerateDocumentRequest {
  entityType: string;
  entityId: UUID;
  templateName: string;
  outputFormat?: 'PDF' | 'DOCX' | 'HTML';
}
