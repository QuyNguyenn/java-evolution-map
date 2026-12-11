import { releaseStatus } from '../model/releases';
import { useApp } from './context';

export const REPO_URL = 'https://github.com/QuyNguyenn/java-evolution-map';

/** Sources, freshness and project links. */
export function Footer() {
  const { data } = useApp();
  const { lastReleased, planned } = releaseStatus(data.versions, data.builtAt);
  const next = data.versions.find((v) => v.id === planned[0]);
  return (
    <footer class="page-footer">
      <div class="footer-col">
        <h3>Sources</h3>
        <p>Every stage, JEP and date comes from openjdk.org JEP and JDK project pages and release notes.</p>
        <a href={`${REPO_URL}/blob/master/docs/domain/sources.md`} target="_blank" rel="noopener">
          All sources →
        </a>
      </div>
      <div class="footer-col">
        <h3>Updated</h3>
        <p>Data built {data.builtAt.slice(0, 16).replace('T', ' ')} UTC</p>
        <p>
          Released up to Java {lastReleased}
          {next && ` · Java ${next.id} planned (${next.ga.slice(0, 7)})`}
        </p>
      </div>
      <div class="footer-col">
        <h3>Project</h3>
        <a href={REPO_URL} target="_blank" rel="noopener">
          GitHub · QuyNguyenn/java-evolution-map
        </a>
        <a href={`${REPO_URL}/issues/new`} target="_blank" rel="noopener">
          Report a content error
        </a>
        <a href={`${REPO_URL}/blob/master/LICENSE`} target="_blank" rel="noopener">
          MIT licence
        </a>
      </div>
    </footer>
  );
}
