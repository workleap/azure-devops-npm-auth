import { expect } from 'chai';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { YarnConfig, UserYarnConfig, ProjectYarnConfig } from '../yarn-config';

describe('user yarn config', () => {
    it('user yarn file path not empty', () => {
        var config = new UserYarnConfig();
        expect(config.filePath).to.not.be.empty;
    });
});

describe('project yarn config', () => {
    it('project yarn file path not empty', () => {
        var config = new ProjectYarnConfig(process.cwd());
        expect(config.filePath).to.not.be.empty;
    });
});

describe('yarn config', () => {
    it('if yarn file doesn\'t exist, get returns undefined.', () => {
        var config = new YarnConfig("i-dont-exist-path");
        var value = config.get("something");
        expect(value).to.be.undefined;
    });
    it('if yarn file doesn\'t exist, getRegistries returns empty array.', () => {
        var config = new YarnConfig("i-dont-exist-path");
        var value = config.getRegistries();
        expect(value).to.be.an('array').that.is.empty;
    });
});

describe('yarn auth token', () => {
    it('is stored under a key that Yarn matches to the registry.', () => {
        var file = join(mkdtempSync(join(tmpdir(), 'yarnrc-')), '.yarnrc.yml');
        var config = new YarnConfig(file, true);
        config.setRegistryAuthToken('https://pkgs.dev.azure.com/org/_packaging/feed/npm/registry/', 'token');
        expect(config.get('npmRegistries')).to.have.property('//pkgs.dev.azure.com/org/_packaging/feed/npm/registry/');
    });
});
