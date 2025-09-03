import React, { useRef } from 'react';
import { TrendingUp, Droplets, Thermometer, Cloud, Zap, Shield, Database, Download } from 'lucide-react';
import ReportCard from './ReportCard';
import SystemPerformance from './SystemPerformance';

const Reports: React.FC = () => {
  const reportRef = useRef<HTMLDivElement>(null);

  const dailyReports = [
    {
      title: 'Avg Temperature',
      value: '27.6°C',
      icon: Thermometer,
      color: 'orange' as const,
    },
    {
      title: 'Avg Humidity',
      value: '65%',
      icon: Cloud,
      color: 'blue' as const,
    },
    {
      title: 'Soil Moisture',
      value: '58%',
      icon: Droplets,
      color: 'green' as const,
    },
    {
      title: 'Soil pH',
      value: '6.8',
      icon: Database,
      color: 'purple' as const,
    },
    {
      title: 'Power Usage',
      value: '7.5 kWh',
      icon: Zap,
      color: 'purple' as const,
    },
    {
      title: 'Security Alerts',
      value: '2',
      icon: Shield,
      color: 'red' as const,
    },
  ];

  // Function to generate and download a professional PDF report
  const downloadPDF = async () => {
    if (reportRef.current) {
      try {
        // Create a new window with a professionally styled report
        const printWindow = window.open('', '_blank');
        if (printWindow) {
          // Get the data for the report
          const reportData = dailyReports.map(report => ({
            metric: report.title,
            value: report.value
          }));

          // Create HTML content for the PDF
          const htmlContent = `
            <!DOCTYPE html>
            <html>
              <head>
                <title>Daily Environmental Report</title>
                <style>
                  * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                  }
                  
                  body {
                    font-family: 'Helvetica Neue', Arial, sans-serif;
                    line-height: 1.6;
                    color: #333;
                    max-width: 800px;
                    margin: 0 auto;
                    padding: 30px;
                    background: #fff;
                  }
                  
                  .header {
                    text-align: center;
                    border-bottom: 3px solid #2D8C4B;
                    padding-bottom: 20px;
                    margin-bottom: 30px;
                  }
                  
                  .title {
                    font-size: 28px;
                    font-weight: bold;
                    color: #2D8C4B;
                    margin-bottom: 10px;
                  }
                  
                  .subtitle {
                    font-size: 16px;
                    color: #666;
                    margin-bottom: 5px;
                  }
                  
                  .date {
                    font-size: 14px;
                    color: #888;
                    font-style: italic;
                  }
                  
                  .section {
                    margin-bottom: 30px;
                  }
                  
                  .section-title {
                    font-size: 20px;
                    font-weight: bold;
                    color: #333;
                    margin-bottom: 15px;
                    padding-bottom: 8px;
                    border-bottom: 1px solid #eee;
                  }
                  
                  .metrics-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                    margin-bottom: 30px;
                  }
                  
                  .metric-card {
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    padding: 15px;
                    background: #f9f9f9;
                  }
                  
                  .metric-title {
                    font-weight: bold;
                    color: #555;
                    margin-bottom: 8px;
                  }
                  
                  .metric-value {
                    font-size: 20px;
                    font-weight: bold;
                    color: #2D8C4B;
                  }
                  
                  .table {
                    width: 100%;
                    border-collapse: collapse;
                    margin: 20px 0;
                  }
                  
                  .table th {
                    background-color: #2D8C4B;
                    color: white;
                    text-align: left;
                    padding: 12px;
                    font-weight: bold;
                  }
                  
                  .table td {
                    padding: 12px;
                    border-bottom: 1px solid #ddd;
                  }
                  
                  .table tr:nth-child(even) {
                    background-color: #f5f5f5;
                  }
                  
                  .interpretation {
                    background: #f0f8f6;
                    border-left: 4px solid #2D8C4B;
                    padding: 15px;
                    margin: 20px 0;
                    border-radius: 0 4px 4px 0;
                  }
                  
                  .interpretation h3 {
                    margin-bottom: 10px;
                    color: #2D8C4B;
                  }
                  
                  .interpretation ul {
                    padding-left: 20px;
                  }
                  
                  .interpretation li {
                    margin-bottom: 8px;
                  }
                  
                  .footer {
                    text-align: center;
                    margin-top: 40px;
                    padding-top: 20px;
                    border-top: 1px solid #eee;
                    color: #888;
                    font-size: 12px;
                  }
                  
                  @media print {
                    body {
                      padding: 20px;
                    }
                    
                    .no-print {
                      display: none;
                    }
                  }
                </style>
              </head>
              <body>
                <div class="header">
                  <div class="title">Daily Environmental Report</div>
                  <div class="subtitle">Comprehensive Agricultural Monitoring System</div>
                  <div class="date">Generated on: ${new Date().toLocaleDateString()}</div>
                </div>
                
                <div class="section">
                  <div class="section-title">Summary Metrics</div>
                  <table class="table">
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${reportData.map(item => `
                        <tr>
                          <td>${item.metric}</td>
                          <td>${item.value}</td>
                        </tr>
                      `).join('')}
                    </tbody>
                  </table>
                </div>
                
                <div class="section">
                  <div class="section-title">System Performance</div>
                  <p>This section contains detailed system performance data including charts and graphs. In a full implementation, this would include visualizations of temperature trends, humidity fluctuations, and power consumption patterns over time.</p>
                </div>
                
                <div class="section">
                  <div class="section-title">Data Interpretation</div>
                  <div class="interpretation">
                    <ul>
                      <li>Temperature levels are within optimal range for plant growth</li>
                      <li>Humidity levels are maintained at recommended levels</li>
                      <li>Soil moisture content is adequate for healthy root development</li>
                      <li>Power consumption is within expected parameters</li>
                      <li>No critical security alerts detected in the reporting period</li>
                    </ul>
                  </div>
                </div>
                
                <div class="footer">
                  Report generated automatically by Agricultural Monitoring System<br>
                  For technical support, contact: support@agrisys.com
                </div>
              </body>
            </html>
          `;

          printWindow.document.write(htmlContent);
          printWindow.document.close();

          // Wait for content to load, then trigger print
          setTimeout(() => {
            printWindow.print();
          }, 500);
        }
      } catch (error) {
        console.error('Error generating PDF:', error);
        alert('Failed to generate PDF. Please try again.');
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <TrendingUp className="w-8 h-8 text-green-600" />
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Daily Report</h2>
          <p className="text-gray-600">(75 readings including soil analysis)</p>
        </div>
      </div>

      {/* Download PDF Button */}
      <div className="flex justify-end">
        <button
          onClick={downloadPDF}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition-all duration-200"
        >
          <Download className="w-5 h-5" />
          <span className="font-medium">Download PDF Report</span>
        </button>
      </div>

      <div ref={reportRef} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {dailyReports.map((report, index) => (
            <ReportCard key={index} report={report} />
          ))}
        </div>

        <SystemPerformance />
      </div>
    </div>
  );
};

export default Reports;