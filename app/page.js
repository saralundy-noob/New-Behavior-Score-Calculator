"use client";

import React, { useState, useEffect } from 'react';

const BehaviorScoreCalculatorInline = () => {
  // Default configuration based on the PDF
  const defaultConfig = {
    categories: {
      'Simulated Phish': { enabled: true, baselinePoints: 20, maxPoints: 30 },
      'Real Phish': { enabled: true, baselinePoints: 5, maxPoints: 10 },
      'Training & Compliance': { enabled: true, baselinePoints: 10, maxPoints: 10 },
      'Data Security': { enabled: true, baselinePoints: 12, maxPoints: 12 },
      'Access & Auth': { enabled: true, baselinePoints: 8, maxPoints: 23 },
      'Web Security': { enabled: true, baselinePoints: 15, maxPoints: 15 }
    },
    insights: {
      'Simulated Phish': [
        {
          id: 1,
          name: 'Reported simulated phish',
          thresholds: { low: '>0', med: '>1', high: '>2' },
          points: { low: 3, med: 7, high: 10 }
        },
        {
          id: 2,
          name: 'Clicked link on a simulated phish',
          thresholds: { low: '>0', med: '>1', high: '' },
          points: { low: -5, med: -10, high: 0 }
        },
        {
          id: 3,
          name: 'Entered credentials on simulated phish website',
          thresholds: { low: '', med: '', high: '' },
          points: { low: 0, med: 0, high: 0 },
          anyValue: 'ANY',
          anyPoints: -10
        }
      ],
      'Real Phish': [
        {
          id: 1,
          name: 'Real or Suspected Phish Reported',
          thresholds: { low: '>0', med: '>1', high: '' },
          points: { low: 2, med: 5, high: 0 }
        },
        {
          id: 2,
          name: 'Phish Clicked',
          thresholds: { low: '>0', med: '>1', high: '>2' },
          points: { low: -1, med: -3, high: -5 }
        }
      ],
      'Training & Compliance': [
        {
          id: 1,
          name: 'Training Past Due',
          thresholds: { low: '>0', med: '>1', high: '' },
          points: { low: -5, med: -10, high: 0 }
        }
      ],
      'Data Security': [
        {
          id: 1,
          name: 'Malware Installed',
          thresholds: { low: '', med: '', high: '' },
          points: { low: 0, med: 0, high: 0 },
          anyValue: 'ANY',
          anyPoints: -2
        },
        {
          id: 2,
          name: 'Sensitive Data Uploaded',
          thresholds: { low: '', med: '', high: '' },
          points: { low: 0, med: 0, high: 0 },
          anyValue: 'ANY',
          anyPoints: -2
        }
      ],
      'Access & Auth': [
        {
          id: 1,
          name: 'MFA Used',
          thresholds: { low: '', med: '', high: '' },
          points: { low: 0, med: 0, high: 0 },
          anyValue: 'ANY',
          anyPoints: 10
        },
        {
          id: 2,
          name: 'Password Manager Used',
          thresholds: { low: '', med: '', high: '' },
          points: { low: 0, med: 0, high: 0 },
          anyValue: 'ANY',
          anyPoints: 5
        }
      ],
      'Web Security': [
        {
          id: 1,
          name: 'Malicious Website',
          thresholds: { low: '', med: '', high: '' },
          points: { low: 0, med: 0, high: 0 },
          anyValue: 'ANY',
          anyPoints: -5
        },
        {
          id: 2,
          name: 'Website Blocked',
          thresholds: { low: '>0', med: '>1', high: '>2' },
          points: { low: -1, med: -3, high: -5 }
        }
      ]
    }
  };

  // Available insights from Excel data (BEHAVIOR type + time patterns only)
  const availableInsights = {
    'Simulated Phish': [
      'Action taken on simulated phish website',
      'Action taken on simulated phish website (2 times in 90 days)',
      'Clicked link on a simulated phish',
      'Clicked link on a simulated phish (2 times in 90 days)',
      'Clicked link on a simulated phish (3 times in 180 days)',
      'Clicked link on a simulated phish and did not report',
      'Clicked link on simulated SMS phish',
      'Clicked link on simulated SMS phish (2 times in 90 days)',
      'Entered credentials on simulated phish website',
      'Entered credentials on simulated phish website (2 times in 90 days)',
      'Opened a simulated phish',
      'Opened a simulated phish (2 times in 90 days)',
      'Opened an attachment to simulated phish',
      'Opened an attachment to simulated phish (2 times in 90 days)',
      'Opened simulated phish and did not report',
      'Opened simulated phish and did not report (2 times in 90 days)',
      'Reported simulated phish',
      'Reported simulated phish (2 times in 90 days)',
      'Reported simulated phish (3 times in 90 days)',
      'Reported simulated phish with no action',
      'Reported simulated phish with no attachment opened',
      'Reported simulated phish with no click',
      'Reported simulated phish with no failure'
    ],
    'Real Phish': [
      'Action taken on simulated phish website',
      'Action taken on simulated phish website (2 times in 90 days)',
      'Clicked link on a simulated phish',
      'Clicked link on a simulated phish (2 times in 90 days)',
      'Clicked link on a simulated phish (3 times in 180 days)',
      'Clicked link on a simulated phish and did not report',
      'Clicked link on simulated SMS phish',
      'Clicked link on simulated SMS phish (2 times in 90 days)',
      'Reported real phish',
      'Reported real phish (3 times in 30 days)',
      'Targeted by real phish',
      'Targeted by real phish (3 times in 30 days)'
    ],
    'Training & Compliance': [
      'Completed training',
      'Completed training on time',
      'Completed training that was past due',
      'Emergency notification test failed to respond',
      'Emergency notification test response received',
      'Failed training',
      'Org security confidence high',
      'Org security confidence low',
      'Org security confidence medium',
      'Passed training',
      'Training overdue',
      'Training overdue (3 times in 90 days)',
      'Training past due'
    ],
    'Data Security': [
      'Accessed data in bulk',
      'Accessed suspicious data',
      'Accessed unauthorized media',
      'Accessed unauthorized media (2 times in 30 days)',
      'Bypassed policy to transfer data',
      'Clean desk policy infraction',
      'Clean desk policy infraction with sensitive data confiscated',
      'Clean desk policy infraction with sensitive data exposed',
      'Downloaded large file',
      'Downloaded sensitive data',
      'Emailed file externally',
      'Emailed sensitive data externally',
      'Failed to encrypt data in motion',
      'Failed to encrypt data in storage',
      'Processed sensitive data',
      'Shared file externally',
      'Shared sensitive data externally',
      'Transferred data to personal device',
      'Transferred sensitive data to personal device',
      'Uploaded file externally',
      'Uploaded sensitive data externally',
      'Used removable media',
      'Used removable media with sensitive data'
    ],
    'Access & Auth': [
      'Credentials reset',
      'Credentials stale',
      'Enabled passwordless login',
      'Escalated privileges',
      'Failed SSO login on IDP',
      'Failed login',
      'Failed login (100 times in 30 days)',
      'Failed login (30 times in 7 days)',
      'Logged in from unusual location',
      'Logged in from unusual time',
      'Logged in using passwordless login',
      'Logged in with MFA',
      'Logged in with password manager',
      'Logged in without MFA',
      'Multiple accounts accessed',
      'Shared credentials',
      'Used default credentials',
      'Used weak password'
    ],
    'Web Security': [
      'Access warned on website',
      'Access warned on website (2 times in 7 days)',
      'Accessed malicious website',
      'Accessed malicious website (2 times in 30 days)',
      'Attempted website access was blocked',
      'Attempted website access was blocked (30 times in 30 days)',
      'Attempted website access was blocked (60 times in 90 days)',
      'Bypassed website block',
      'Bypassed website block (2 times in 30 days)'
    ]
  };

  const [config, setConfig] = useState(defaultConfig);

  const toggleCategory = (categoryName) => {
    setConfig(prev => ({
      ...prev,
      categories: {
        ...prev.categories,
        [categoryName]: {
          ...prev.categories[categoryName],
          enabled: !prev.categories[categoryName].enabled
        }
      }
    }));
  };

  const addInsight = (categoryName) => {
    const newId = Math.max(...config.insights[categoryName].map(i => i.id), 0) + 1;
    setConfig(prev => ({
      ...prev,
      insights: {
        ...prev.insights,
        [categoryName]: [
          ...prev.insights[categoryName],
          {
            id: newId,
            name: availableInsights[categoryName][0] || 'Reported simulated phish',
            thresholds: { low: '', med: '', high: '' },
            points: { low: 0, med: 0, high: 0 }
          }
        ]
      }
    }));
  };

  const removeInsight = (categoryName, insightId) => {
    setConfig(prev => ({
      ...prev,
      insights: {
        ...prev.insights,
        [categoryName]: prev.insights[categoryName].filter(i => i.id !== insightId)
      }
    }));
  };

  const updateInsight = (categoryName, insightId, field, value) => {
    setConfig(prev => ({
      ...prev,
      insights: {
        ...prev.insights,
        [categoryName]: prev.insights[categoryName].map(insight =>
          insight.id === insightId
            ? { ...insight, [field]: value }
            : insight
        )
      }
    }));
  };

  const updateInsightThreshold = (categoryName, insightId, threshold, value) => {
    setConfig(prev => ({
      ...prev,
      insights: {
        ...prev.insights,
        [categoryName]: prev.insights[categoryName].map(insight =>
          insight.id === insightId
            ? { ...insight, thresholds: { ...insight.thresholds, [threshold]: value } }
            : insight
        )
      }
    }));
  };

  const updateInsightPoints = (categoryName, insightId, threshold, value) => {
    setConfig(prev => ({
      ...prev,
      insights: {
        ...prev.insights,
        [categoryName]: prev.insights[categoryName].map(insight =>
          insight.id === insightId
            ? { ...insight, points: { ...insight.points, [threshold]: parseInt(value) || 0 } }
            : insight
        )
      }
    }));
  };

  const calculateTotalBaseline = () => {
    return Object.entries(config.categories)
      .filter(([_, category]) => category.enabled)
      .reduce((sum, [_, category]) => sum + category.baselinePoints, 0);
  };

  const calculateTotalMaximum = () => {
    return Object.entries(config.categories)
      .filter(([_, category]) => category.enabled)
      .reduce((sum, [_, category]) => sum + category.maxPoints, 0);
  };

  const exportConfiguration = () => {
    const configString = JSON.stringify(config, null, 2);
    const blob = new Blob([configString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'behavior_score_config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyConfiguration = () => {
    const configString = JSON.stringify(config, null, 2);
    navigator.clipboard.writeText(configString).then(() => {
      alert('Configuration copied to clipboard!');
    });
  };

  const styles = {
    container: {
      maxWidth: '80rem',
      margin: '0 auto',
      padding: '1.5rem',
      backgroundColor: '#f9fafb',
      minHeight: '100vh',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      padding: '1.5rem',
      marginBottom: '1.5rem'
    },
    mainTitle: {
      fontSize: '1.875rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    subtitle: {
      color: '#6b7280',
      marginBottom: '1rem'
    },
    buttonGroup: {
      display: 'flex',
      gap: '1rem',
      marginBottom: '1.5rem'
    },
    primaryButton: {
      padding: '0.5rem 1rem',
      backgroundColor: '#2563eb',
      color: 'white',
      borderRadius: '0.375rem',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    successButton: {
      padding: '0.5rem 1rem',
      backgroundColor: '#059669',
      color: 'white',
      borderRadius: '0.375rem',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.2s'
    },
    sectionTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '0.5rem'
    },
    sectionSubtitle: {
      color: '#6b7280',
      marginBottom: '1rem'
    },
    infoBanner: {
      backgroundColor: '#374151',
      color: 'white',
      padding: '0.75rem',
      borderRadius: '0.375rem',
      marginBottom: '1rem',
      fontSize: '0.875rem'
    },
    categoriesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '1rem',
      maxWidth: '64rem'
    },
    categoryCard: {
      border: '1px solid #93c5fd',
      borderRadius: '0.5rem',
      padding: '1rem',
      backgroundColor: '#dbeafe'
    },
    categoryHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '0.5rem'
    },
    categoryTitle: {
      fontWeight: '500',
      color: '#111827'
    },
    toggleButton: {
      padding: '0.25rem 0.75rem',
      fontSize: '0.75rem',
      borderRadius: '9999px',
      fontWeight: '500',
      border: 'none',
      cursor: 'pointer'
    },
    toggleButtonOn: {
      backgroundColor: '#059669',
      color: 'white'
    },
    toggleButtonOff: {
      backgroundColor: '#d1d5db',
      color: '#6b7280'
    },
    categoryPoints: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    overviewGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1.5rem',
      marginBottom: '1.5rem'
    },
    scenarioCard: {
      border: '1px solid',
      borderRadius: '0.5rem',
      padding: '1rem'
    },
    bestCaseCard: {
      backgroundColor: '#f0fdf4',
      borderColor: '#bbf7d0'
    },
    worstCaseCard: {
      backgroundColor: '#fef2f2',
      borderColor: '#fecaca'
    },
    scenarioTitle: {
      fontSize: '1.125rem',
      fontWeight: '600',
      marginBottom: '0.75rem'
    },
    bestCaseTitle: {
      color: '#166534'
    },
    worstCaseTitle: {
      color: '#991b1b'
    },
    scenarioList: {
      fontSize: '0.875rem',
      listStyle: 'none',
      padding: 0,
      margin: 0
    },
    bestCaseList: {
      color: '#15803d'
    },
    worstCaseList: {
      color: '#dc2626'
    },
    totalsGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1.5rem'
    },
    totalCard: {
      border: '1px solid',
      borderRadius: '0.5rem',
      padding: '1rem'
    },
    baselineCard: {
      backgroundColor: '#eff6ff',
      borderColor: '#93c5fd'
    },
    maximumCard: {
      backgroundColor: '#f0fdf4',
      borderColor: '#bbf7d0'
    },
    totalTitle: {
      fontSize: '1.125rem',
      fontWeight: '600',
      marginBottom: '0.5rem'
    },
    baselineTitle: {
      color: '#1e40af'
    },
    maximumTitle: {
      color: '#166534'
    },
    totalSubtitle: {
      fontSize: '0.875rem',
      marginBottom: '0.5rem'
    },
    baselineSubtitle: {
      color: '#2563eb'
    },
    maximumSubtitle: {
      color: '#059669'
    },
    totalScore: {
      fontSize: '1.875rem',
      fontWeight: '700'
    },
    baselineScore: {
      color: '#1e40af'
    },
    maximumScore: {
      color: '#166534'
    },
    categoryHeaderSection: {
      backgroundColor: '#2563eb',
      color: 'white',
      padding: '1rem',
      borderRadius: '0.5rem 0.5rem 0 0',
      margin: '-1.5rem -1.5rem 1.5rem -1.5rem'
    },
    categoryHeaderTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      margin: 0
    },
    categoryContent: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '1.5rem'
    },
    pointSummaryTitle: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '0.75rem'
    },
    pointSummaryContent: {
      fontSize: '0.875rem'
    },
    pointRow: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '0.5rem'
    },
    positive: {
      fontWeight: '500'
    },
    negative: {
      color: '#dc2626',
      fontWeight: '500'
    },
    insightsSectionHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '0.75rem'
    },
    insightsSectionTitle: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827',
      margin: 0
    },
    dangerButton: {
      padding: '0.25rem 0.75rem',
      backgroundColor: '#dc2626',
      color: 'white',
      borderRadius: '0.375rem',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.875rem'
    },
    insightsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    },
    insightCard: {
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      padding: '1rem'
    },
    insightHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '0.75rem'
    },
    insightSelect: {
      flex: 1,
      padding: '0.5rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.375rem',
      marginRight: '0.5rem',
      fontSize: '0.875rem'
    },
    thresholdsList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    thresholdRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    thresholdLabel: {
      fontSize: '0.875rem',
      fontWeight: '500',
      width: '3rem',
      textTransform: 'uppercase'
    },
    thresholdInput: {
      flex: 1,
      padding: '0.5rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.375rem',
      fontSize: '0.875rem'
    },
    pointsInput: {
      width: '4rem',
      padding: '0.5rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.375rem',
      fontSize: '0.875rem'
    },
    pointsLabel: {
      fontSize: '0.875rem'
    },
    pointsIndicator: {
      width: '1rem',
      height: '1rem',
      backgroundColor: '#ef4444',
      borderRadius: '50%'
    }
  };

  // Media query styles for responsive design
  const useMediaQuery = (query) => {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
      const media = window.matchMedia(query);
      if (media.matches !== matches) {
        setMatches(media.matches);
      }
      const listener = () => setMatches(media.matches);
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    }, [matches, query]);

    return matches;
  };

  const isLargeScreen = useMediaQuery('(min-width: 1024px)');

  // Apply responsive styles
  if (isLargeScreen) {
    styles.overviewGrid.gridTemplateColumns = 'repeat(2, 1fr)';
    styles.totalsGrid.gridTemplateColumns = 'repeat(2, 1fr)';
    styles.categoryContent.gridTemplateColumns = 'repeat(2, 1fr)';
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.mainTitle}>Behavior Score Calculator</h1>
        <p style={styles.subtitle}>Configure scoring categories and insights for behavior analysis</p>
        
        <div style={styles.buttonGroup}>
          <button
            onClick={exportConfiguration}
            style={styles.primaryButton}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1d4ed8'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#2563eb'}
          >
            Export Configuration
          </button>
          <button
            onClick={copyConfiguration}
            style={styles.successButton}
            onMouseOver={(e) => e.target.style.backgroundColor = '#047857'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#059669'}
          >
            Copy Configuration
          </button>
        </div>
      </div>

      {/* Available Categories */}
      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Available Categories</h2>
        <p style={styles.sectionSubtitle}>Toggle categories on or off to include them in your scoring configuration.</p>
        
        <div style={styles.infoBanner}>
          <p>Toggle categories on/off to show or hide them below.</p>
        </div>

        <div style={styles.categoriesGrid}>
          {Object.entries(config.categories).map(([categoryName, category]) => (
            <div key={categoryName} style={styles.categoryCard}>
              <div style={styles.categoryHeader}>
                <h3 style={styles.categoryTitle}>{categoryName}</h3>
                <button
                  onClick={() => toggleCategory(categoryName)}
                  style={{
                    ...styles.toggleButton,
                    ...(category.enabled ? styles.toggleButtonOn : styles.toggleButtonOff)
                  }}
                >
                  {category.enabled ? 'ON' : 'OFF'}
                </button>
              </div>
              <p style={styles.categoryPoints}>Points: {category.baselinePoints}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Overview */}
      <div style={styles.card}>
        <h2 style={styles.sectionTitle}>Overview</h2>
        <p style={styles.sectionSubtitle}>Summary of scoring scenarios and baseline calculations across all categories.</p>
        
        <div style={styles.infoBanner}>
          <p>Overall scoring scenarios and point allocations for each category.</p>
        </div>

        <div style={styles.overviewGrid}>
          <div style={{...styles.scenarioCard, ...styles.bestCaseCard}}>
            <h3 style={{...styles.scenarioTitle, ...styles.bestCaseTitle}}>Best Case Scenario</h3>
            <ul style={{...styles.scenarioList, ...styles.bestCaseList}}>
              <li style={{marginBottom: '0.25rem'}}>• All positive insights at their highest values</li>
              <li style={{marginBottom: '0.25rem'}}>• User earns baseline protection plus maximum bonuses</li>
              <li style={{marginBottom: '0.25rem'}}>• No negative behaviors triggered</li>
            </ul>
          </div>
          
          <div style={{...styles.scenarioCard, ...styles.worstCaseCard}}>
            <h3 style={{...styles.scenarioTitle, ...styles.worstCaseTitle}}>Worst Case Scenario</h3>
            <ul style={{...styles.scenarioList, ...styles.worstCaseList}}>
              <li style={{marginBottom: '0.25rem'}}>• All risky insights triggered at maximum severity</li>
              <li style={{marginBottom: '0.25rem'}}>• No positive behaviors to offset penalties</li>
              <li style={{marginBottom: '0.25rem'}}>• Score approaches zero</li>
            </ul>
          </div>
        </div>

        <div style={styles.totalsGrid}>
          <div style={{...styles.totalCard, ...styles.baselineCard}}>
            <h3 style={{...styles.totalTitle, ...styles.baselineTitle}}>Total Baseline Score</h3>
            <p style={{...styles.totalSubtitle, ...styles.baselineSubtitle}}>Sum of worst-case negative points across all categories</p>
            <div style={{...styles.totalScore, ...styles.baselineScore}}>{calculateTotalBaseline()}</div>
          </div>
          
          <div style={{...styles.totalCard, ...styles.maximumCard}}>
            <h3 style={{...styles.totalTitle, ...styles.maximumTitle}}>Total Maximum Possible Score</h3>
            <p style={{...styles.totalSubtitle, ...styles.maximumSubtitle}}>Sum of all category maximum possible scores</p>
            <div style={{...styles.totalScore, ...styles.maximumScore}}>{calculateTotalMaximum()}</div>
          </div>
        </div>
      </div>

      {/* Category Scoring */}
      {Object.entries(config.categories)
        .filter(([_, category]) => category.enabled)
        .map(([categoryName, category]) => (
        <div key={categoryName} style={styles.card}>
          <div style={styles.categoryHeaderSection}>
            <h2 style={styles.categoryHeaderTitle}>{categoryName} ({category.baselinePoints} points)</h2>
          </div>

          <div style={styles.categoryContent}>
            <div>
              <h3 style={styles.pointSummaryTitle}>Point Calculation Summary</h3>
              <div style={styles.pointSummaryContent}>
                <div style={styles.pointRow}>
                  <span>Maximum Possible:</span>
                  <span style={styles.positive}>+{category.maxPoints}</span>
                </div>
                <div style={styles.pointRow}>
                  <span>Baseline Score:</span>
                  <span style={styles.negative}>{category.baselinePoints}</span>
                </div>
              </div>
            </div>

            <div>
              <div style={styles.insightsSectionHeader}>
                <h3 style={styles.insightsSectionTitle}>Behavior Insights</h3>
                <button
                  onClick={() => addInsight(categoryName)}
                  style={styles.dangerButton}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#b91c1c'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#dc2626'}
                >
                  + Add Insight
                </button>
              </div>

              <div style={styles.insightsList}>
                {config.insights[categoryName]?.map((insight) => (
                  <div key={insight.id} style={styles.insightCard}>
                    <div style={styles.insightHeader}>
                      <select
                        value={insight.name}
                        onChange={(e) => updateInsight(categoryName, insight.id, 'name', e.target.value)}
                        style={styles.insightSelect}
                      >
                        {availableInsights[categoryName]?.map((insightName) => (
                          <option key={insightName} value={insightName}>{insightName}</option>
                        ))}
                      </select>
                      <button
                        onClick={() => removeInsight(categoryName, insight.id)}
                        style={styles.dangerButton}
                        onMouseOver={(e) => e.target.style.backgroundColor = '#b91c1c'}
                        onMouseOut={(e) => e.target.style.backgroundColor = '#dc2626'}
                      >
                        Remove
                      </button>
                    </div>

                    {insight.anyValue ? (
                      <div style={styles.thresholdsList}>
                        <div style={styles.thresholdRow}>
                          <span style={styles.thresholdLabel}>ANY:</span>
                          <input
                            type="text"
                            value={insight.anyValue}
                            style={styles.thresholdInput}
                            readOnly
                          />
                          <input
                            type="number"
                            value={insight.anyPoints || 0}
                            onChange={(e) => updateInsight(categoryName, insight.id, 'anyPoints', parseInt(e.target.value) || 0)}
                            style={styles.pointsInput}
                          />
                          <span style={styles.pointsLabel}>pts</span>
                          <span style={styles.pointsIndicator}></span>
                        </div>
                      </div>
                    ) : (
                      <div style={styles.thresholdsList}>
                        {['low', 'med', 'high'].map((threshold) => (
                          <div key={threshold} style={styles.thresholdRow}>
                            <span style={styles.thresholdLabel}>{threshold}:</span>
                            <input
                              type="text"
                              value={insight.thresholds[threshold]}
                              onChange={(e) => updateInsightThreshold(categoryName, insight.id, threshold, e.target.value)}
                              style={styles.thresholdInput}
                              placeholder={`${threshold} threshold`}
                            />
                            <input
                              type="number"
                              value={insight.points[threshold]}
                              onChange={(e) => updateInsightPoints(categoryName, insight.id, threshold, e.target.value)}
                              style={styles.pointsInput}
                            />
                            <span style={styles.pointsLabel}>pts</span>
                            <span style={styles.pointsIndicator}></span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BehaviorScoreCalculatorInline;