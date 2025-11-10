import { Pinecone } from '@pinecone-database/pinecone';

let pineconeClient: Pinecone | null = null;

export async function getPineconeClient() {
  if (!process.env.PINECONE_API_KEY) {
    console.warn('Warning: PINECONE_API_KEY not set. Vector search will not work.');
    return null;
  }

  if (!pineconeClient) {
    pineconeClient = new Pinecone({
      apiKey: process.env.PINECONE_API_KEY,
    });
  }

  return pineconeClient;
}

export async function getPineconeIndex() {
  const client = await getPineconeClient();
  if (!client) return null;

  const indexName = process.env.PINECONE_INDEX_NAME || 'aiguru-embeddings';
  return client.index(indexName);
}

// Store document chunks with embeddings
export async function storeDocumentEmbeddings(
  chapterId: string,
  chunks: Array<{ text: string; embedding: number[]; metadata: any }>
) {
  try {
    const index = await getPineconeIndex();
    if (!index) {
      throw new Error('Pinecone not configured');
    }

    const vectors = chunks.map((chunk, idx) => ({
      id: `${chapterId}_chunk_${idx}`,
      values: chunk.embedding,
      metadata: {
        text: chunk.text,
        chapterId,
        ...chunk.metadata,
      },
    }));

    await index.upsert(vectors);
    return { success: true, count: vectors.length };
  } catch (error: any) {
    console.error('Error storing embeddings:', error);
    throw new Error(`Failed to store embeddings: ${error.message}`);
  }
}

// Search for relevant context
export async function searchRelevantContext(
  queryEmbedding: number[],
  chapterId?: string,
  topK: number = 5
) {
  try {
    const index = await getPineconeIndex();
    if (!index) {
      throw new Error('Pinecone not configured');
    }

    const filter = chapterId ? { chapterId } : undefined;

    const results = await index.query({
      vector: queryEmbedding,
      topK,
      includeMetadata: true,
      filter,
    });

    return results.matches.map(match => ({
      text: match.metadata?.text as string,
      score: match.score,
      metadata: match.metadata,
    }));
  } catch (error: any) {
    console.error('Error searching context:', error);
    throw new Error(`Failed to search context: ${error.message}`);
  }
}

// Delete chapter embeddings
export async function deleteChapterEmbeddings(chapterId: string) {
  try {
    const index = await getPineconeIndex();
    if (!index) {
      throw new Error('Pinecone not configured');
    }

    await index.deleteMany({ chapterId });
    return { success: true };
  } catch (error: any) {
    console.error('Error deleting embeddings:', error);
    throw new Error(`Failed to delete embeddings: ${error.message}`);
  }
}
