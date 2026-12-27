import { release } from '@abelspithost/conventional-commits-changelog';

await release({
  isDryRun: process.argv.includes('--dry-run'),
  changelogWriterOptions: {
    remoteRepositoryInformation: {
      host: 'https://github.com',
      owner: 'aspithost',
      repository: 'commitlint',
    },
  },
});
