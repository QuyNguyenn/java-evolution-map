import { useStore } from '../state/store';
import { useApp } from './context';
import { MetroMap } from './MetroMap';
import { Toolbar } from './Toolbar';
import { TrackView } from './TrackView';
import { VersionView } from './VersionView';

export function App() {
  const { data, store } = useApp();
  const view = useStore(store, (s) => s.view);
  const total = data.features.length;
  const adjust = data.features.filter((f) => f.migration.impact === 'adjust').length;
  const lts = data.versions.filter((v) => v.lts);
  const lastLts = lts[lts.length - 1].id;
  const after = data.versions.filter((v) => v.id > lastLts).map((v) => v.id);

  return (
    <main>
      <header class="page-header">
        <h1>Java 8 → 25: bản đồ tiến hóa</h1>
        <p class="lead">
          {total} thay đổi từ Java {lts[0].id} đến {lastLts}
          {after.length > 0 && ` (kèm hướng đi ${after[0]}–${after[after.length - 1]})`}, xếp theo các{' '}
          <b>dự án OpenJDK</b>, <b>nguyên tắc định hướng</b> và <b>cải tiến liên tục</b>. Mỗi tuyến là một dự án; mỗi ga
          là một giai đoạn ở một phiên bản. {adjust} thay đổi được đánh dấu <span class="impact">⚠</span> cần điều chỉnh
          khi migrate.
        </p>
        <details class="howto">
          <summary>Cách đọc</summary>
          <ul>
            <li>
              Trục ngang là thời gian thật: khoảng trống 8 → 9 dài 3,5 năm là lý do Java chuyển sang phát hành 6
              tháng/bản.
            </li>
            <li>
              Một tính năng lớn đi qua nhiều ga: incubator → preview (nhiều vòng) → final. Các ga của cùng tính năng
              được nối bằng đường mảnh.
            </li>
            <li>
              Tuyến "Backport về Java 8" cho biết thay đổi nào đã có trong các bản update 8uXXX – baseline thật của dự
              án là bản update cụ thể.
            </li>
            <li>
              Bên dưới bản đồ: xem theo dự án (đọc ngang) hoặc theo phiên bản (đọc dọc). Mỗi bản LTS có tóm tắt chặng:
              nhận được gì, phải sửa gì.
            </li>
          </ul>
        </details>
      </header>
      <Toolbar />
      <MetroMap />
      {view === 'track' ? <TrackView /> : <VersionView />}
      <footer class="page-footer">
        Nguồn: openjdk.org (JEP & trang JDK N), release notes. Dữ liệu build lúc{' '}
        {data.builtAt.slice(0, 16).replace('T', ' ')} UTC ·{' '}
        <a href="https://github.com/QuyNguyenn/java-evolution-map" target="_blank" rel="noopener">
          GitHub
        </a>
      </footer>
    </main>
  );
}
