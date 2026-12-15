import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Cadence180',
  description: 'How Cadence180 handles workout, health, location, account, diagnostic and third-party service data.',
  alternates: { canonical: '/privacy_policy/' },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-[#fff6ef] px-6 py-12 text-[#2e1b20] sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="text-sm font-bold text-[#a54530] hover:underline">← Cadence180</Link>
        <h1 className="mt-10 text-4xl font-black tracking-tight sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-[#70524b]">Last updated: December 15, 2026</p>
        <div className="mt-5 flex gap-4 text-sm font-semibold text-[#a54530]"><a href="#english">English</a><a href="#chinese">简体中文</a></div>

        <article id="english" lang="en" className="mt-14 space-y-9 text-base leading-7 text-[#513d39] [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#2e1b20] [&_a]:text-[#a54530] [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          <section><h2>1. About this policy</h2><p>This policy describes how Cadence180 (the “app”), operated by the Cadence180 team, handles information when you use the app. Contact us at <a href="mailto:juvenpp@gmail.com">juvenpp@gmail.com</a> with privacy questions or requests.</p></section>
          <section><h2>2. Information used by the app</h2><ul>
            <li><strong>Workout and location:</strong> When you start a run and allow location access, the app uses GPS locations and timestamps to calculate and record your route, distance and pace. It records workout information such as start time, duration and cadence settings. Location access may continue in the background during an active workout.</li>
            <li><strong>Health and fitness:</strong> With your permission, the app reads workout-related data from Apple Health, including heart rate, steps or cadence, distance and active energy. It may save workouts to Apple Health. Compatible AirPods and other sources can provide heart-rate readings through Apple Health.</li>
            <li><strong>Motion:</strong> With permission, the app can use headphone motion data to display an AirPods orientation preview.</li>
            <li><strong>Apple sign-in:</strong> If you choose Sign in with Apple, Apple may provide an identifier, name and email or a private relay address. The app stores sign-in information on your device.</li>
            <li><strong>Media:</strong> With your permission, the app accesses your music library and available podcast media to let you select and control playback.</li>
            <li><strong>Support:</strong> If you email us, we receive your email address and the information you choose to include.</li>
          </ul></section>
          <section><h2>3. How information is used and stored</h2><p>Workout and route records and app settings are primarily stored on your device and used to provide tracking, coaching, announcements and history. Apple Health manages data saved to it separately. Device backup and Apple services are subject to your settings and Apple’s policies. We use support messages to respond to your request.</p></section>
          <section><h2>4. Analytics and diagnostics</h2><p>Current and earlier app versions use PostHog for app analytics. Events can include app usage, device information and workout measurements such as duration, distance, heart rate, cadence and active energy. Some events also include media titles or playlist names. These events are sent to PostHog. We are preparing an app update to remove PostHog and stop these analytics transmissions; until you install an updated version, earlier versions can continue to send them.</p><p className="mt-4">The app also uses Sentry for crash and diagnostic reporting. Reports can include device and app information, error details and an IP address. Diagnostic data helps us investigate reliability problems. The forthcoming update turns off the SDK setting that adds default personally identifiable information and automatic breadcrumbs.</p></section>
          <section><h2>5. Optional services and sharing</h2><p>If you connect Strava and choose to upload an activity, the app sends workout information and a GPX route to Strava. Strava processes information under its own <a href="https://www.strava.com/legal/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>. Apple processes information through Apple Health, Sign in with Apple, Apple Music and other Apple services under its own policies. PostHog and Sentry process analytics and diagnostics for us as described above. We may disclose information where required by law.</p></section>
          <section><h2>6. Retention and deletion</h2><p>On-device workout records remain until deleted. The app offers record deletion and an account deletion option in Settings that attempts to remove local account information, settings and workout records. Removing the app may remove its locally stored data; Apple Health, device backups and Strava data are managed separately. Disconnect Strava in the app and manage or delete uploaded activities in Strava. Revoke permissions in iOS Settings or Apple Health.</p><p className="mt-4">Analytics and diagnostic records are retained according to our service configurations and applicable obligations; deleting local app data does not automatically delete copies already held by those services. Email <a href="mailto:juvenpp@gmail.com">juvenpp@gmail.com</a> to request access to or deletion of information we hold. We may need information to identify the relevant records and will respond as required by applicable law.</p></section>
          <section><h2>7. Transfers, children and changes</h2><p>Our service providers may process information in countries other than yours, including the European Union and the United States. We do not knowingly collect personal information from children where parental consent is required without that consent; contact us if you believe a child has provided information. We may update this policy and will post the revised date on this page.</p></section>
        </article>

        <article id="chinese" lang="zh-Hans" className="mt-20 space-y-9 border-t border-[#dfbfb1] pt-14 text-base leading-8 text-[#513d39] [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#2e1b20] [&_a]:text-[#a54530] [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          <h1 className="text-3xl font-black text-[#2e1b20]">隐私政策</h1><p>更新日期：2026 年 12 月 15 日</p>
          <section><h2>1. 关于本政策</h2><p>本政策说明 Cadence180 团队运营的 Cadence180 应用如何处理信息。如有隐私问题或请求，请联系 <a href="mailto:juvenpp@gmail.com">juvenpp@gmail.com</a>。</p></section>
          <section><h2>2. 应用使用的信息</h2><ul>
            <li><strong>运动和位置：</strong>开始跑步并允许定位后，应用使用 GPS 位置和时间计算、记录路线、距离与配速，并记录运动开始时间、时长和目标步频等。进行中的运动可能在后台继续使用定位。</li>
            <li><strong>健康和健身：</strong>经你授权，应用从 Apple 健康读取与运动有关的心率、步数或步频、距离和活动能量等数据，也可能将训练记录写入 Apple 健康。兼容的 AirPods 等设备可通过 Apple 健康提供心率数据。</li>
            <li><strong>运动传感器：</strong>经授权，应用可使用耳机运动数据展示 AirPods 的佩戴方向预览。</li>
            <li><strong>Apple 登录：</strong>如果你选择通过 Apple 登录，Apple 可能提供标识符、姓名和邮箱或隐藏邮箱地址；登录信息存储在设备上。</li>
            <li><strong>媒体：</strong>经授权，应用访问音乐资料库和可用的播客媒体，供你选择和控制播放。</li>
            <li><strong>支持：</strong>如果你通过邮件联系我们，我们会收到你的邮箱和你主动提供的内容。</li>
          </ul></section>
          <section><h2>3. 使用和存储</h2><p>运动与路线记录、应用设置主要保存在设备上，用于运动追踪、教练、语音播报和历史记录。写入 Apple 健康的数据由 Apple 健康另行管理；设备备份和 Apple 服务受你的设置及 Apple 政策约束。我们使用支持邮件回复你的请求。</p></section>
          <section><h2>4. 分析和诊断</h2><p>当前及早期版本使用 PostHog 进行应用分析，发送的事件可能包含使用情况、设备信息，以及运动时长、距离、心率、步频和活动能量等指标；部分事件还包含媒体标题或播放列表名称。我们正在准备移除 PostHog 的应用更新，以停止这些分析数据传输；在安装更新之前，旧版本仍可能发送这些数据。</p><p className="mt-4">应用还使用 Sentry 收集崩溃和诊断报告，以排查稳定性问题。报告可能包含设备和应用信息、错误详情及 IP 地址。即将推出的更新会关闭 SDK 默认个人信息和自动操作记录设置。</p></section>
          <section><h2>5. 可选服务和共享</h2><p>如果你连接 Strava 并选择上传活动，应用会向 Strava 发送运动信息和 GPX 路线。Strava 根据其<a href="https://www.strava.com/legal/privacy" target="_blank" rel="noopener noreferrer">隐私政策</a>处理数据。Apple 健康、Apple 登录、Apple Music 等服务由 Apple 按其政策处理信息；PostHog 和 Sentry 按上文所述为我们处理分析与诊断数据。我们也可能依法披露信息。</p></section>
          <section><h2>6. 保存和删除</h2><p>设备上的运动记录会保留至删除。应用提供记录删除功能，以及设置中的删除账户选项，用于尝试删除本地账户信息、设置和运动记录。卸载应用可能删除应用的本地数据；Apple 健康、设备备份和 Strava 中的数据需要分别管理。你可以在应用中断开 Strava，并在 Strava 管理或删除已上传的活动；也可以在 iOS 设置或 Apple 健康中撤销授权。</p><p className="mt-4">分析和诊断记录的保留期取决于服务配置及适用义务；删除本地应用数据不会自动删除这些服务已经保存的数据。如需查询或请求删除我们持有的信息，请联系 <a href="mailto:juvenpp@gmail.com">juvenpp@gmail.com</a>。我们可能需要信息以定位相关记录，并会按适用法律处理请求。</p></section>
          <section><h2>7. 跨境处理、儿童与政策变更</h2><p>服务提供商可能在你所在国家或地区以外处理信息，包括欧盟和美国。对于依法需要家长同意的儿童，我们不会在明知的情况下未经同意收集其个人信息；如认为儿童向我们提供了信息，请联系我们。政策更新时，我们会在本页公布更新日期。</p></section>
        </article>
      </div>
    </main>
  );
}
