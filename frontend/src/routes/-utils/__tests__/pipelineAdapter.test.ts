import type { ResearchPipeline } from '#/types/pipeline.type'
import { mapPipelineToTopic } from '../pipelineAdapter'

const createBasePipeline = (
  overrides: Partial<ResearchPipeline> = {},
): ResearchPipeline => ({
  id: 'pipe-1',
  title: 'Vision Transformers',
  initialPrompt: 'Self-Attention in Vision Transformers',
  currentStage: 'COMPLETED',
  status: 'COMPLETED',
  mode: 'INTERACTIVE',
  checkpoint: 'NONE',
  stageData: {},
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:05:00Z',
  ...overrides,
})

describe('mapPipelineToTopic', () => {
  it('returns null when pipeline is null or undefined', () => {
    expect(mapPipelineToTopic(null)).toBeNull()
    expect(mapPipelineToTopic(undefined)).toBeNull()
  })

  it('maps synthesis definitions, mechanisms, and case studies into report sections', () => {
    const pipeline = createBasePipeline({
      stageData: {
        synthesis: {
          anchorPaperId: 'paper-1',
          concept: 'Vision Transformers',
          generatedAt: '2026-01-01T00:05:00Z',
          definitions: [
            {
              term: 'Patch Embedding',
              definition: 'Linear projection of flattened 2D image patches.',
              citation: {
                paperId: 'paper-1',
                verbatimText: 'We split an image into fixed-size patches.',
              },
            },
          ],
          mechanisms: [
            {
              stepNumber: 1,
              description: 'Prepend learnable class token.',
              citation: {
                paperId: 'paper-1',
                verbatimText: 'Similar to BERT [class] token.',
              },
            },
          ],
          caseStudies: [
            {
              industryDomain: 'Medical Imaging',
              problemSolved: 'Tumor segmentation',
              methodApplied: 'ViT backbone',
              outcome: 'Improved Dice score by 3.2%',
              citation: {
                paperId: 'paper-2',
                verbatimText: 'Evaluated on BraTS dataset.',
              },
            },
          ],
        },
      },
    })

    const topic = mapPipelineToTopic(pipeline)

    expect(topic).not.toBeNull()
    expect(topic?.sections).toHaveLength(3)
    expect(topic?.sections[0].id).toBe('sec-definitions')
    expect(topic?.sections[0].paragraphs[0].text).toContain('Patch Embedding')
    expect(topic?.sections[1].id).toBe('sec-mechanisms')
    expect(topic?.sections[2].id).toBe('sec-cases')
  })

  it('maps graph nodes by role and resolves metadata from anchorPaper', () => {
    const pipeline = createBasePipeline({
      stageData: {
        anchorPaper: {
          id: 'paper-anchor',
          title: 'An Image is Worth 16x16 Words',
          abstract: 'Transformers for image recognition at scale.',
          authors: [{ name: 'Alexey Dosovitskiy' }],
          year: 2021,
          citationCount: 45000,
          influentialCitationCount: 5000,
          venue: 'ICLR',
        },
        graph: {
          anchorPaperId: 'paper-anchor',
          traversedAt: '2026-01-01T00:04:00Z',
          nodes: [
            {
              paperId: 'paper-anchor',
              title: 'An Image is Worth 16x16 Words',
              year: 2021,
              citationCount: 45000,
              role: 'ANCHOR',
              inDegree: 2,
              outDegree: 1,
            },
            {
              paperId: 'paper-foundational',
              title: 'Attention Is All You Need',
              year: 2017,
              citationCount: 120000,
              role: 'FOUNDATIONAL_REFERENCE',
              inDegree: 1,
              outDegree: 0,
            },
          ],
          edges: [
            {
              sourcePaperId: 'paper-anchor',
              targetPaperId: 'paper-foundational',
              intent: 'extends',
            },
          ],
        },
      },
    })

    const topic = mapPipelineToTopic(pipeline)

    expect(topic?.references).toHaveLength(2)
    expect(topic?.references[0]).toMatchObject({
      id: 'paper-anchor',
      num: 1,
      authors: 'Alexey Dosovitskiy',
      role: 'Anchor Paper',
      journal: 'ICLR',
    })
    expect(topic?.references[1]).toMatchObject({
      id: 'paper-foundational',
      num: 2,
      title: 'Attention Is All You Need',
    })
  })
})
