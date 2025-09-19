"use client";

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const BehaviorScoreCalculator = () => {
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
        }
      ],
      'Real Phish': [
        {
          id: 1,
          name: 'Real or Suspected Phish Reported',
          thresholds: { low: '>0', med: '>1', high: '' },
          points: { low: 2, med: 5, high: 0 }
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
        }
      ],
      'Web Security': [
        {
          id: 1,
          name: 'Website Blocked',
          thresholds: { low: '>0', med: '>1', high: '>2' },
          points: { low: -1, med: -3, high: -5 }
        }
      ]
    }
  };

  const availableInsights = {
    'Simulated Phish': [
      'Reported simulated phish',
      'Clicked link on a simulated phish',
      'Entered credentials on simulated phish website',
      'Opened a simulated phish',
      'Opened an attachment to simulated phish'
    ],
    'Real Phish': [
      'Real or Suspected Phish Reported',
      'Phish Clicked',
      'Reported real phish',
      'Targeted by real phish'
    ],
    'Training & Compliance': [
      'Training Past Due',
      'Completed training',
      'Failed training',
      'Training overdue'
    ],
    'Data Security': [
      'Malware Installed',
      'Sensitive Data Uploaded',
      'Downloaded sensitive data',
      'Shared sensitive data externally'
    ],
    'Access & Auth': [
      'MFA Used',
      'Password Manager Used',
      'Failed login',
      'Logged in from unusual location'
    ],
    'Web Security': [
      'Website Blocked',
      'Malicious Website',
      'Accessed malicious website',
      'Bypassed website block'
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
            name: availableInsights[categoryName][0] || 'New Insight',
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

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Behavior Score Calculator</CardTitle>
          <CardDescription>
            Configure scoring categories and insights for behavior analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Button onClick={exportConfiguration} variant="default">
              Export Configuration
            </Button>
            <Button onClick={copyConfiguration} variant="secondary">
              Copy Configuration
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Categories</CardTitle>
          <CardDescription>
            Toggle categories on or off to include them in your scoring configuration.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-3 rounded mb-4">
            <p className="text-sm text-muted-foreground">Toggle categories on/off to show or hide them below.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(config.categories).map(([categoryName, category]) => (
              <Card key={categoryName} className="bg-card">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{categoryName}</CardTitle>
                    <Badge variant={category.enabled ? "default" : "secondary"}>
                      {category.enabled ? 'ON' : 'OFF'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">Points: {category.baselinePoints}</p>
                  <Button
                    onClick={() => toggleCategory(categoryName)}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    Toggle
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Overview</CardTitle>
          <CardDescription>
            Summary of scoring scenarios and baseline calculations across all categories.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-3 rounded mb-6">
            <p className="text-sm text-muted-foreground">Overall scoring scenarios and point allocations for each category.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Best Case Scenario</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• All positive insights at their highest values</li>
                  <li>• User earns baseline protection plus maximum bonuses</li>
                  <li>• No negative behaviors triggered</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardHeader>
                <CardTitle className="text-red-800">Worst Case Scenario</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• All risky insights triggered at maximum severity</li>
                  <li>• No positive behaviors to offset penalties</li>
                  <li>• Score approaches zero</li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-blue-800">Total Baseline Score</CardTitle>
                <CardDescription className="text-blue-600">
                  Sum of baseline points across all categories
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-800">{calculateTotalBaseline()}</div>
              </CardContent>
            </Card>

            <Card className="bg-green-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-green-800">Total Maximum Possible Score</CardTitle>
                <CardDescription className="text-green-600">
                  Sum of all category maximum possible scores
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-800">{calculateTotalMaximum()}</div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {Object.entries(config.categories)
        .filter(([_, category]) => category.enabled)
        .map(([categoryName, category]) => (
          <Card key={categoryName}>
            <CardHeader className="bg-primary text-primary-foreground rounded-t-lg">
              <CardTitle>{categoryName} ({category.baselinePoints} points)</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold mb-3">Point Calculation Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Maximum Possible:</span>
                      <span className="font-medium">+{category.maxPoints}</span>
                    </div>
                    <div className="flex justify-between text-destructive">
                      <span>Baseline Score:</span>
                      <span className="font-medium">{category.baselinePoints}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-semibold">Behavior Insights</h3>
                    <Button
                      onClick={() => addInsight(categoryName)}
                      variant="destructive"
                      size="sm"
                    >
                      + Add Insight
                    </Button>
                  </div>

                  <div className="space-y-4">
                    {config.insights[categoryName]?.map((insight) => (
                      <Card key={insight.id}>
                        <CardContent className="pt-4">
                          <div className="flex justify-between items-start mb-3">
                            <Select
                              value={insight.name}
                              onValueChange={(value) => updateInsight(categoryName, insight.id, 'name', value)}
                            >
                              <SelectTrigger className="flex-1 mr-2">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {availableInsights[categoryName]?.map((insightName) => (
                                  <SelectItem key={insightName} value={insightName}>
                                    {insightName}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Button
                              onClick={() => removeInsight(categoryName, insight.id)}
                              variant="destructive"
                              size="sm"
                            >
                              Remove
                            </Button>
                          </div>

                          {insight.anyValue ? (
                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium w-12">ANY:</span>
                                <Input
                                  type="text"
                                  value={insight.anyValue}
                                  className="flex-1"
                                  readOnly
                                />
                                <Input
                                  type="number"
                                  value={insight.anyPoints || 0}
                                  onChange={(e) => updateInsight(categoryName, insight.id, 'anyPoints', parseInt(e.target.value) || 0)}
                                  className="w-16"
                                />
                                <span className="text-sm">pts</span>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-2">
                              {['low', 'med', 'high'].map((threshold) => (
                                <div key={threshold} className="flex items-center gap-2">
                                  <span className="text-sm font-medium w-12 uppercase">{threshold}:</span>
                                  <Input
                                    type="text"
                                    value={insight.thresholds[threshold]}
                                    onChange={(e) => updateInsightThreshold(categoryName, insight.id, threshold, e.target.value)}
                                    className="flex-1"
                                    placeholder={`${threshold} threshold`}
                                  />
                                  <Input
                                    type="number"
                                    value={insight.points[threshold]}
                                    onChange={(e) => updateInsightPoints(categoryName, insight.id, threshold, e.target.value)}
                                    className="w-16"
                                  />
                                  <span className="text-sm">pts</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
    </div>
  );
};

export default BehaviorScoreCalculator;