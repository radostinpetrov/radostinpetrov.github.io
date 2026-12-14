'use client';
import ReactECharts from 'echarts-for-react';
import { useSystemDarkMode } from '@/lib/useSystemDarkMode';

export default function CountryRecordChart({
  data, user, updatedAt
}: { data: { country: string; score: number }[]; user: string; updatedAt?: string }) {
  const dark = useSystemDarkMode();
  const countries = data.map(d => d.country);
  const scores = data.map(d => d.score);
  const colors = scores.map(s => (s > 0 ? '#2ecc71' : s < 0 ? '#e74c3c' : '#95a5a6'));

  const option = {
    backgroundColor: 'transparent',
    title: { subtext: updatedAt ? `Updated ${new Date(updatedAt).toLocaleString()}` : '' },
    media: [
      { query: { maxWidth: 350 }, option: { title: { text: `Country record — ${user}` } } },
      { option: { title: { text: `Record by opponent country — ${user}` } } },
    ],
    xAxis: { type: 'value' },
    yAxis: { type: 'category', data: countries },
    series: [{ type: 'bar', data: scores, itemStyle: { color: (p: { dataIndex: number }) => colors[p.dataIndex] } }],
    grid: { left: 120, right: 20, top: 60, bottom: 40 }
  };

  return <ReactECharts theme={dark ? 'dark' : undefined} option={option} style={{ height: Math.max(420, countries.length * 18) }} />;
}
