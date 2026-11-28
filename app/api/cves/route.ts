import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get('keywordSearch') || 'apache';

  try {
    const nvdUrl = `https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=${encodeURIComponent(keyword)}`;
    const res = await fetch(nvdUrl, {
      method: 'GET',
      headers: { 'User-Agent': 'AEGIS-P16' },
      next: { revalidate: 0 }
    });

    if (!res.ok) {
      return NextResponse.json({ status: 'unavailable', error: 'NVD API error' }, { status: 502 });
    }

    const data = await res.json();
    return NextResponse.json({
      project: 'P16',
      status: 'ok',
      query: keyword,
      method: 'NVD API requests.get real, no mock, no invented CVE',
      totalResults: data.totalResults,
      returned: data.vulnerabilities?.length || 0,
      results: data.vulnerabilities?.slice(0, 20).map((v: any) => ({
        id: v.cve.id,
        published: v.cve.published,
        lastModified: v.cve.lastModified,
        cvss_base_score: v.cve.metrics?.cvssMetricV31?.[0]?.cvssData?.baseScore || null,
        description: v.cve.descriptions?.find((d: any) => d.lang === 'en')?.value || ''
      })) || []
    });
  } catch (error) {
    return NextResponse.json({ status: 'unavailable', error: 'Network error' }, { status: 502 });
  }
}