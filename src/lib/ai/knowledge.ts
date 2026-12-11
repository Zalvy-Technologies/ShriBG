/**
 * Shribhuti — Knowledge Base & RAG Retrieval Engine.
 *
 * Implements document chunking, TF-IDF keyword search, and RAG retrieval
 * designed for seamless integration with vector stores (Pinecone, pgvector).
 *
 * @module lib/ai/knowledge
 */

import type { KnowledgeChunk } from "@/types/ai";

export interface IKnowledgeStore {
  search(query: string, topK?: number): Promise<KnowledgeChunk[]>;
  indexDocument(title: string, source: string, content: string): Promise<void>;
}

export class InMemoryKnowledgeStore implements IKnowledgeStore {
  private chunks: KnowledgeChunk[] = [];

  constructor() {
    this.seedDefaultKnowledge();
  }

  private seedDefaultKnowledge(): void {
    const docs = [
      {
        id: "Shribhuti-overview",
        title: "Shribhuti Platform Overview & Vision",
        source: "src/data/knowledge/platform-overview.md",
        content: `Shribhuti Group is a technology-driven business group operating four divisions: Technologies, Education, Labs, and Ventures.
We build production AI systems and enterprise automation, develop practical talent through project-based learning, issue verifiable credentials, and form new ventures from proven capability.
Participants on Shribhuti build real-world AI microservices, earn verifiable completion credentials, and progress into industry roles with portfolios that prove their work.`,
      },
      {
        id: "Shribhuti-education",
        title: "Shribhuti Education — Engineering Accelerator & Process",
        source: "src/data/knowledge/engineering-accelerator.md",
        content: `Shribhuti Education runs a selective 8-12 week practical engineering accelerator.
Participants work in small squads building real production features such as AI chatbots, RAG pipelines, code interpreters, and automated workflows.
Key benefits include 1-on-1 mentorship, a verified GitHub project portfolio, verifiable completion credentials, and career advancement support.`,
      },
      {
        id: "SHRIBHUTI-Certificates",
        title: "Shribhuti Certificate Verification",
        source: "src/data/knowledge/certificates-guide.md",
        content: `Every credential carries a verification ID in the format SHR-2026-XXXX and a verification hash, both printed on the issued document and encoded in its QR code.
Anyone (recruiters, employers, institutions) can verify a certificate by visiting /verify and entering the certificate ID or scanning the credential QR code.
Key fields shown: Student Name, Track Title, Completion Date, Issuer, and Verification Hash. An ID with no matching record is reported as not verified.`,
      },
      {
        id: "Shribhuti-resumes",
        title: "ATS Optimization & Tech Resume Best Practices",
        source: "src/data/knowledge/resume-tips.md",
        content: `For maximum ATS pass rates:
1. Use single-column clean formatting with standard section headings (Experience, Education, Skills, Projects).
2. Quantify achievements (e.g. 'Reduced latency by 45%', 'Built AI pipeline serving 10k daily users').
3. Include specific tech stack keywords (Next.js, TypeScript, PostgreSQL, Docker, Gemini, PyTorch).
4. Avoid images, complex tables, or non-standard fonts that confuse ATS parsers.`,
      },
    ];

    for (const doc of docs) {
      this.chunks.push({
        id: doc.id,
        title: doc.title,
        source: doc.source,
        content: doc.content,
        relevanceScore: 1.0,
      });
    }
  }

  async indexDocument(title: string, source: string, content: string): Promise<void> {
    await Promise.resolve();
    const id = `chunk_${String(Date.now())}_${Math.random().toString(36).substring(2, 7)}`;
    this.chunks.push({
      id,
      title,
      source,
      content,
      relevanceScore: 1.0,
    });
  }

  async search(query: string, topK = 3): Promise<KnowledgeChunk[]> {
    await Promise.resolve();
    const queryTerms = query
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "")
      .split(/\s+/)
      .filter((t) => t.length > 2);

    if (queryTerms.length === 0) {
      return this.chunks.slice(0, topK);
    }

    const scored = this.chunks.map((chunk) => {
      const textLower = `${chunk.title} ${chunk.content}`.toLowerCase();
      let matchCount = 0;
      for (const term of queryTerms) {
        if (textLower.includes(term)) matchCount++;
      }
      const score = matchCount / queryTerms.length;
      return { ...chunk, relevanceScore: score };
    });

    scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
    return scored.filter((c) => c.relevanceScore > 0).slice(0, topK);
  }
}

export const defaultKnowledgeStore = new InMemoryKnowledgeStore();
