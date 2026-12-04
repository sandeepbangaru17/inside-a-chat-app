import type { Lesson } from '../../../engine/types'
import { cast } from './cast'

const all = ['meta', 'blocks', 'laptop', 'api', 'local']

export const commitNeedBlocks: Lesson = {
  id: '2.2',
  title: 'Commit and “Need Blocks”',
  summary: 'The conversation between the laptop and the servers when a file is uploaded: describe it first, then send only what is missing.',
  minutes: 5,
  level: 'Intermediate',
  metrics: ['STEP', 'BLOCKS SENT', 'FILE VISIBLE'],
  youWillLearn: [
    'Why the laptop describes the file before sending it',
    'What the “need blocks” answer means',
    'When the new file becomes real for other devices',
  ],
  actors: [
    cast.meta(0, -0.2),
    cast.blocks(2.4, 0.2),
    cast.laptop(-3, 3.6),
    cast.api(-0.2, 3.2),
    cast.local(-3, 6.6),
  ],
  steps: [
    {
      title: 'Describe, then send',
      badge: 'model',
      body: [
        'Alice’s laptop has cut her 10 MB presentation into three blocks and a list of hashes. Instead of sending all 10 MB straight away, it first sends the servers the description: “I want slides.pptx to be these three blocks.”',
        'That request is cheap, a few hundred bytes, and it lets the servers say what they actually need.',
      ],
      scene: {
        show: all,
        dim: ['blocks'],
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }],
        chips: [{ id: 'c', at: 'api', text: 'commit: [a3f…, 9c2…, 51e…]', flow: 'request' }],
        animate: [{ chip: 'c', path: ['laptop', 'api'] }],
        metrics: { STEP: 'commit', 'BLOCKS SENT': '0', 'FILE VISIBLE': 'no' },
      },
    },
    {
      title: '“Need blocks”',
      badge: 'reported',
      body: [
        'In 2014 Dropbox’s engineers described this first call as a commit. If some blocks are missing from block storage, the commit call returns “need blocks”, listing which ones.',
        'The servers check each hash against block storage. Here none of the three is there yet, so all three are needed.',
      ],
      scene: {
        show: all,
        links: [{ from: 'api', to: 'blocks', flow: 'read', dashed: true }, { from: 'api', to: 'laptop', flow: 'response', dashed: true }],
        chips: [{ id: 'n', at: 'laptop', text: 'need: a3f…, 9c2…, 51e…', flow: 'response' }],
        animate: [{ chip: 'n', path: ['blocks', 'api', 'laptop'] }],
        focus: [{ id: 'blocks', note: 'Which hashes are here?' }],
        metrics: { STEP: 'need blocks', 'BLOCKS SENT': '0', 'FILE VISIBLE': 'no' },
      },
    },
    {
      title: 'Sending the blocks',
      badge: 'reported',
      body: [
        'The laptop uploads the blocks it was asked for. Each one is stored under its hash, so in this model the servers can check it arrived intact by hashing it again.',
        'In this model, if the connection drops after the first block, that block is already safe. Next time, “need blocks” lists only the other two.',
      ],
      keyIdea: 'An interrupted upload resumes from the blocks that are missing.',
      scene: {
        show: all,
        dim: ['meta'],
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', flow: 'media', dashed: true }, { from: 'api', to: 'blocks' }],
        chips: [{ id: 'b', at: 'blocks', text: 'a3f… · 9c2… · 51e…', flow: 'media' }],
        animate: [{ chip: 'b', path: ['laptop', 'api', 'blocks'] }],
        metrics: { STEP: 'upload', 'BLOCKS SENT': '3', 'FILE VISIBLE': 'no' },
      },
    },
    {
      title: 'Commit again',
      badge: 'reported',
      body: [
        'With every block in place, the laptop repeats the commit. This time nothing is missing, so the servers record the new file in the metadata: a new row in what the 2014 post calls the Server File Journal.',
        'Only now does slides.pptx exist for Alice’s other devices.',
      ],
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', flow: 'request', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks', flow: 'read', dashed: true }],
        chips: [{ id: 'm', at: 'meta', text: 'slides.pptx · v1', flow: 'request' }],
        animate: [{ chip: 'm', path: ['laptop', 'api', 'meta'] }],
        metrics: { STEP: 'commit', 'BLOCKS SENT': '3', 'FILE VISIBLE': 'yes' },
      },
    },
    {
      title: 'Why this order',
      badge: 'model',
      body: [
        'Blocks first, record last means no device is ever told about a file whose pieces aren’t there yet.',
        'And because the servers ask only for what they lack, a block they already hold for Alice, from a file she copied or an earlier version, doesn’t travel again.',
      ],
      keyIdea: 'Describe, fill the gaps, then make it official.',
      scene: {
        show: all,
        links: [{ from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        focus: [{ id: 'meta', note: 'Written last' }],
        metrics: { STEP: '—', 'BLOCKS SENT': 'only missing ones', 'FILE VISIBLE': 'after the commit' },
      },
    },
    {
      title: 'Recap',
      badge: 'reported',
      body: ['The upload as Dropbox’s engineers described it in 2014, in four moves.'],
      table: {
        head: ['Move', 'What travels', 'Answer'],
        rows: [
          ['Commit', 'the list of hashes', '“need blocks”'],
          ['Upload', 'only the missing blocks', 'stored by hash'],
          ['Commit again', 'the same list', 'new version recorded'],
          ['Other devices', '—', 'can now see the file'],
        ],
      },
      scene: {
        show: all,
        links: [{ from: 'local', to: 'laptop' }, { from: 'laptop', to: 'api', dashed: true }, { from: 'api', to: 'meta' }, { from: 'api', to: 'blocks' }],
        metrics: { STEP: 'done', 'BLOCKS SENT': 'only missing ones', 'FILE VISIBLE': 'yes' },
      },
    },
  ],
}
