/**
 */
export default {
  branches: ['main'],
  plugins: [
    [
      '@semantic-release/commit-analyzer',
      {
        preset: 'conventionalcommits',
        releaseRules: [{ type: 'build', scope: 'deps', release: 'patch' }],
      },
    ],
    [
      '@semantic-release/release-notes-generator',
      {
        preset: 'conventionalcommits',
        presetConfig: {
          types: [
            { type: 'feat', section: 'Features' },
            { type: 'feature', section: 'Features' },
            { type: 'fix', section: 'Bug Fixes' },
            { type: 'perf', section: 'Performance Improvements' },
            { type: 'revert', section: 'Reverts' },
            {
              type: 'build',
              scope: 'deps',
              section: 'Dependencies',
              hidden: false,
            },
            { type: 'docs', section: 'Documentation', hidden: true },
            { type: 'style', section: 'Styles', hidden: true },
            {
              type: 'chore',
              section: 'Miscellaneous Chores',
              hidden: true,
            },
            {
              type: 'refactor',
              section: 'Code Refactoring',
              hidden: true,
            },
            { type: 'test', section: 'Tests', hidden: true },
            { type: 'build', section: 'Build System', hidden: true },
            {
              type: 'ci',
              section: 'Continuous Integration',
              hidden: true,
            },
            {
              type: 'wip',
              section: 'Work in Progress',
              hidden: true,
            },
          ],
        },
      },
    ],
    [
      '@semantic-release/changelog',
      {
        changelogFile: 'CHANGELOG.md',
      },
    ],
    [
      '@semantic-release/exec',
      {
        prepareCmd:
          'pnpm version ${nextRelease.version} --git-tag-version=false && pnpm pack --out dist.tgz',
      },
    ],
    [
      '@semantic-release/git',
      {
        assets: ['package.json', 'CHANGELOG.md'],
        message:
          'chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}',
      },
    ],
    [
      '@semantic-release/github',
      {
        assets: 'dist*.tgz',
      },
    ],
  ],
};
