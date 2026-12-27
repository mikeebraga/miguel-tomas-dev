import { PDFDownloadLink, Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer'
import { Link } from 'react-router-dom'
import profileImg from '../assets/me_CV.jpeg'

const RH_ID = '230-060-261'

const blue = '#1d4ed8'
const darkBlue = '#0f172a'
const gray = '#475569'
const red = '#dc2626'

const s = StyleSheet.create({
  page: { fontFamily: 'Helvetica', fontSize: 8.5, color: darkBlue, padding: '11mm 12mm', backgroundColor: '#ffffff' },

  // Header
  header: { flexDirection: 'row', alignItems: 'center', gap: 14, borderBottom: `2pt solid ${blue}`, paddingBottom: 10, marginBottom: 10 },
  photo: { width: 58, height: 58, borderRadius: 29, objectFit: 'cover' },
  headerText: { flex: 1 },
  name: { fontSize: 16, fontFamily: 'Helvetica-Bold', color: darkBlue, marginBottom: 3 },
  title: { fontSize: 9.5, color: blue, marginBottom: 3 },
  contact: { fontSize: 7.8, color: gray },
  summary: { fontSize: 8.2, color: '#334155', lineHeight: 1.35, marginBottom: 12 },

  // Columns
  cols: { flexDirection: 'row', gap: 18 },
  left: { flex: 1.6 },
  right: { width: 150 },

  // Section
  sectionTitle: { fontSize: 7.8, fontFamily: 'Helvetica-Bold', color: blue, textTransform: 'uppercase', letterSpacing: 1.1, borderBottom: `0.5pt solid #bfdbfe`, paddingBottom: 2, marginBottom: 7 },
  section: { marginBottom: 12 },

  // Entry
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 1 },
  entryRole: { fontSize: 8.5, fontFamily: 'Helvetica-Bold', color: darkBlue, flex: 1, paddingRight: 8 },
  entryPeriod: { fontSize: 7.5, color: gray },
  entryCompany: { fontSize: 8, color: blue, marginBottom: 2 },
  entryNote: { fontSize: 7.2, color: '#a16207', marginBottom: 2 },
  bullet: { fontSize: 7.7, color: '#374151', lineHeight: 1.25, marginBottom: 1.5, paddingLeft: 7 },
  entryGap: { marginBottom: 9 },

  // Skills
  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 2.5 },
  skill: { fontSize: 7, color: blue, backgroundColor: '#eff6ff', border: `0.5pt solid #bfdbfe`, borderRadius: 2, paddingHorizontal: 3.5, paddingVertical: 1.3 },

  // Certs
  certBlock: { marginBottom: 4 },
  certLabel: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: '#1e3a8a' },
  certSub: { fontSize: 7.2, color: gray },
  rhHeader: { fontSize: 7.8, fontFamily: 'Helvetica-Bold', color: red, marginBottom: 2, marginTop: 5 },
  rhLine: { fontSize: 7, color: '#374151', lineHeight: 1.2, marginBottom: 1.2 },

  // Languages
  langLine: { fontSize: 8, color: '#374151', marginBottom: 2 },
})

function CVDocument() {
  return (
    <Document title="Miguel Tomás — CV" author="Miguel Tomás Braga" subject="Platform Engineer CV">
      <Page size="A4" style={s.page}>

        {/* Header */}
        <View style={s.header}>
          <Image src={profileImg} style={s.photo} />
          <View style={s.headerText}>
            <Text style={s.name}>Miguel Tomás Beirão Antunes Moreira Braga</Text>
            <Text style={s.title}>Platform Engineer · MLOps · DevOps</Text>
            <Text style={s.contact}>Lisboa, Portugal  |  miguel_braga_inv@outlook.pt  |  github.com/mikeebraga</Text>
          </View>
        </View>

        <Text style={s.summary}>
          Platform Engineer with experience building and operating Kubernetes and OpenShift platforms for national healthcare infrastructure.
          Strong background in GitOps, CI/CD, Ansible, observability, cloud-native architecture, and MLOps.
        </Text>

        <View style={s.cols}>

          {/* LEFT */}
          <View style={s.left}>

            {/* Experience */}
            <View style={s.section}>
              <Text style={s.sectionTitle}>Experience</Text>

              <View style={s.entryGap}>
                <View style={s.entryHeader}>
                  <Text style={s.entryRole}>Platform Engineer — Associate Consultant</Text>
                  <Text style={s.entryPeriod}>Jan 2023 – Present</Text>
                </View>
                <Text style={s.entryCompany}>Timestamp · SPMS (National Health Service IT)</Text>
                <Text style={s.entryNote}>Promoted from DevOps Engineer</Text>
                {[
                  'Managed Kubernetes & OpenShift clusters for national healthcare infrastructure.',
                  'Implemented CI/CD pipelines with GitLab CI across multiple environments.',
                  'Developed Ansible playbooks for configuration management at scale.',
                  'Built observability stack with Prometheus, Grafana, and Loki.',
                  'Client — Navigator: Kafka, Redis, Kasten, FluxCD on OpenShift; GitOps migration; Quay image pipelines.',
                  'Client — NAV: OpenShift support, Artemis, TLS certificates, troubleshooting.',
                ].map((b, i) => <Text key={i} style={s.bullet}>- {b}</Text>)}
              </View>

              <View style={s.entryGap}>
                <View style={s.entryHeader}>
                  <Text style={s.entryRole}>Customer Service & Digital Transformation</Text>
                  <Text style={s.entryPeriod}>Oct 2021 – Jan 2023</Text>
                </View>
                <Text style={s.entryCompany}>Chemetall · BASF Group</Text>
                {[
                  'Managed sales workflows in a global chemical company.',
                  'Participated in AI/ML/Data Science digital transformation initiatives.',
                  'Trained in Python, R, SQL, Tableau, and Microsoft Azure.',
                ].map((b, i) => <Text key={i} style={s.bullet}>- {b}</Text>)}
              </View>
            </View>

            {/* Education */}
            <View style={s.section}>
              <Text style={s.sectionTitle}>Education</Text>

              <View style={s.entryGap}>
                <View style={s.entryHeader}>
                  <Text style={s.entryRole}>MSc in Analysis and Engineering of Big Data — 18/20</Text>
                  <Text style={s.entryPeriod}>2022</Text>
                </View>
                <Text style={s.entryCompany}>FCT Nova de Lisboa</Text>
                <Text style={s.bullet}>- Thesis: "Random Forests Robustness in Genomic Prediction and Selection" - 17/20</Text>
              </View>

              <View>
                <View style={s.entryHeader}>
                  <Text style={s.entryRole}>BSc in Marine Sciences</Text>
                  <Text style={s.entryPeriod}>2020</Text>
                </View>
                <Text style={s.entryCompany}>Escola Náutica Infante D. Henrique</Text>
              </View>
            </View>

          </View>

          {/* RIGHT */}
          <View style={s.right}>

            {/* Skills */}
            <View style={s.section}>
              <Text style={s.sectionTitle}>Core Skills</Text>
              <View style={s.skillsWrap}>
                {['Kubernetes','OpenShift','Docker','Helm','GitLab CI','Ansible','Terraform','Prometheus','Grafana','Loki','MLflow','Kubeflow','OpenShift AI','Falco','Trivy','Kubescape','Python','Shell / Bash','AWS','Azure'].map(sk => (
                  <Text key={sk} style={s.skill}>{sk}</Text>
                ))}
              </View>
            </View>

            {/* Certifications */}
            <View style={s.section}>
              <Text style={s.sectionTitle}>Certifications</Text>
              {[
                { label: 'CKS', sub: 'Jul 2024 · LF-icftssyk18' },
                { label: 'CKAD', sub: 'Jan 2024 · LF-j51wzuddqr' },
                { label: 'CKA', sub: 'Nov 2023 · LF-47ftkstuv5' },
              ].map(c => (
                <View key={c.label} style={s.certBlock}>
                  <Text style={s.certLabel}>{c.label}</Text>
                  <Text style={s.certSub}>{c.sub}</Text>
                </View>
              ))}

              <Text style={s.rhHeader}>Red Hat · {RH_ID}</Text>
              {[
                'RHCA in Enterprise Linux · Nov 2026',
                'RH Specialist in OpenShift Virtualization · Nov 2026',
                'RH Specialist in Building Resilient Microservices · Nov 2026',
                'RHCE in OpenShift · May 2026',
                'RH Dev in AI · Jul 2025',
                'RHCA Cloud-native · Apr 2024',
                'RHCA Sys Admin OpenShift · May 2026',
                'RHCE Ansible · Mar 2024',
                'RHCA Sys Admin Ansible · Mar 2024',
                'RHCE Enterprise Linux · Mar 2024',
                'RHCSA OpenShift · Jul 2023',
                'RHCSA · Apr 2023',
              ].map(c => <Text key={c} style={s.rhLine}>- {c}</Text>)}

              <Text style={s.rhHeader}>HashiCorp</Text>
              <Text style={s.rhLine}>- Terraform Associate · 2026</Text>
            </View>

            {/* Languages */}
            <View style={s.section}>
              <Text style={s.sectionTitle}>Languages</Text>
              <Text style={s.langLine}>Portuguese — Native</Text>
              <Text style={s.langLine}>English — Fluent (C1)</Text>
              <Text style={s.langLine}>Spanish — Basic</Text>
            </View>

          </View>
        </View>

      </Page>
    </Document>
  )
}

export default function CVPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(circle at 15% 15%, rgba(29,78,216,0.16), transparent 32%), #060d17',
      color: '#c9d4e0',
      fontFamily: 'sans-serif',
      padding: '32px 24px 48px',
    }}>
      <div style={{ maxWidth: '1080px', margin: '0 auto' }}>
        <Link to="/" style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          color: '#93c5fd',
          textDecoration: 'none',
          fontSize: '13px',
          fontWeight: '600',
          marginBottom: '56px',
        }}>
          <span aria-hidden="true">←</span> Back to portfolio
        </Link>

        <main style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: 'clamp(48px, 8vw, 96px)',
          alignItems: 'center',
        }}>
          <section>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#60a5fa',
              fontFamily: 'monospace',
              fontSize: '11px',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              marginBottom: '18px',
            }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#3b82f6' }} />
              Curriculum Vitae
            </div>

            <h1 style={{
              margin: '0 0 18px',
              color: '#e2eaf4',
              fontSize: 'clamp(38px, 6vw, 68px)',
              lineHeight: 1.02,
              letterSpacing: '-0.04em',
              fontWeight: '750',
            }}>
              Miguel Tomás<br />
              <span style={{ color: '#3b82f6' }}>Braga</span>
            </h1>

            <p style={{
              maxWidth: '560px',
              margin: '0 0 28px',
              color: '#93a4b8',
              fontSize: '16px',
              lineHeight: 1.75,
            }}>
              Platform Engineer focused on Kubernetes, OpenShift, DevOps and MLOps.
              Download the complete CV as a ready-to-share PDF.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {['A4 PDF', '1 page', 'Updated 2026'].map(label => (
                <span key={label} style={{
                  color: '#93c5fd',
                  fontFamily: 'monospace',
                  fontSize: '11px',
                  padding: '7px 10px',
                  border: '1px solid #1e3a5f',
                  borderRadius: '4px',
                  background: 'rgba(59,130,246,0.06)',
                }}>
                  {label}
                </span>
              ))}
            </div>
          </section>

          <section style={{
            background: '#0b1422',
            border: '1px solid #1e3a5f',
            borderRadius: '14px',
            padding: '18px',
            boxShadow: '0 28px 70px rgba(0,0,0,0.35)',
          }}>
            <div style={{
              position: 'relative',
              minHeight: '300px',
              borderRadius: '10px',
              background: 'linear-gradient(145deg, #e8eef8, #dbe5f3)',
              padding: '28px',
              overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute',
                inset: '0',
                background: 'linear-gradient(135deg, rgba(59,130,246,0.09), transparent 45%)',
              }} />
              <div style={{ position: 'relative', background: '#fff', height: '244px', borderRadius: '4px', padding: '22px', boxShadow: '0 12px 30px rgba(15,23,42,0.18)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingBottom: '12px', borderBottom: '2px solid #1d4ed8' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: '#bfdbfe' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ width: '76%', height: '8px', borderRadius: '2px', background: '#0f172a', marginBottom: '7px' }} />
                    <div style={{ width: '52%', height: '5px', borderRadius: '2px', background: '#3b82f6' }} />
                  </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 0.75fr', gap: '18px', paddingTop: '16px' }}>
                  <div>
                    {[84, 68, 92, 74].map((width, i) => (
                      <div key={i} style={{ width: `${width}%`, height: '5px', borderRadius: '2px', background: i === 0 ? '#1d4ed8' : '#cbd5e1', marginBottom: i === 0 ? '10px' : '7px' }} />
                    ))}
                    {[72, 88, 58, 76].map((width, i) => (
                      <div key={i} style={{ width: `${width}%`, height: '4px', borderRadius: '2px', background: '#e2e8f0', marginBottom: '6px' }} />
                    ))}
                  </div>
                  <div>
                    {[70, 88, 62, 91, 75].map((width, i) => (
                      <div key={i} style={{ width: `${width}%`, height: '5px', borderRadius: '2px', background: i === 0 ? '#1d4ed8' : '#cbd5e1', marginBottom: i === 0 ? '10px' : '7px' }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ padding: '20px 4px 4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <p style={{ margin: '0 0 4px', color: '#e2eaf4', fontSize: '14px', fontWeight: '700' }}>MiguelTomas_CV.pdf</p>
                  <p style={{ margin: 0, color: '#7a9bbf', fontSize: '12px' }}>A4 · PDF document</p>
                </div>
                <div style={{
                  width: '42px',
                  height: '42px',
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: '8px',
                  background: 'rgba(59,130,246,0.10)',
                  border: '1px solid rgba(59,130,246,0.22)',
                  color: '#60a5fa',
                  flexShrink: 0,
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M14 2v6h6M12 11v6m0 0 3-3m-3 3-3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>

              <PDFDownloadLink
                document={<CVDocument />}
                fileName="MiguelTomas_CV.pdf"
                style={{ textDecoration: 'none' }}
              >
                {({ loading, error }) => (
                  <span
                    role="status"
                    aria-live="polite"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '10px',
                      width: '100%',
                      boxSizing: 'border-box',
                      background: error ? '#7f1d1d' : loading ? '#1e3a5f' : '#1d4ed8',
                      color: '#fff',
                      borderRadius: '7px',
                      padding: '14px 20px',
                      fontSize: '14px',
                      fontWeight: '700',
                      cursor: error || loading ? 'wait' : 'pointer',
                      transition: 'background 160ms ease',
                    }}
                  >
                    {error ? 'PDF unavailable' : loading ? 'Preparing PDF...' : 'Download CV'}
                    {!error && !loading && (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                )}
              </PDFDownloadLink>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
