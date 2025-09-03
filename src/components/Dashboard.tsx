import React, { useState, useEffect } from 'react';
import SensorCard from './SensorCard';
import StatusCard from './StatusCard';
import SoilSensorCard from './SoilSensorCard';
import { 
  Droplets, 
  Thermometer, 
  Cloud, 
  Gauge, 
  Eye, 
  Shield, 
  Zap,
  Settings,
  Beaker,
  Egg,
  Power,
  RotateCcw,
  Play,
  Pause,
  Download,
  FileText
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const [sensorData, setSensorData] = useState({
    soilMoisture: 65,
    temperature: 27.5,
    humidity: 61,
    waterLevel: 64,
    motionDetected: true,
    smokeDetected: false,
    powerUsage: 424,
    soilPh: 6.8,
    nitrogen: 45,
    phosphorus: 32,
    potassium: 78,
    soilType: 'Loamy',
    soilTemperature: 24.2,
  });

  const [systemStatus] = useState({
    irrigation: 'Active',
    smartLight: 'Off',
    autoMode: 'Enabled',
  });

  const [incubationStatus, setIncubationStatus] = useState({
    temperature: 37.5,
    humidity: 75,
    eggsCount: 12,
    daysRemaining: 21,
    isIncubating: true,
    targetTemperature: 37.5,
    targetHumidity: 75,
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prev => ({
        ...prev,
        soilMoisture: Math.max(0, Math.min(100, prev.soilMoisture + (Math.random() - 0.5) * 2)),
        temperature: Math.max(0, prev.temperature + (Math.random() - 0.5) * 0.5),
        humidity: Math.max(0, Math.min(100, prev.humidity + (Math.random() - 0.5) * 2)),
        waterLevel: Math.max(0, Math.min(100, prev.waterLevel + (Math.random() - 0.5) * 1)),
        powerUsage: Math.max(0, prev.powerUsage + (Math.random() - 0.5) * 10),
        soilPh: Math.max(4, Math.min(9, prev.soilPh + (Math.random() - 0.5) * 0.1)),
        nitrogen: Math.max(0, Math.min(100, prev.nitrogen + (Math.random() - 0.5) * 2)),
        phosphorus: Math.max(0, Math.min(100, prev.phosphorus + (Math.random() - 0.5) * 1.5)),
        potassium: Math.max(0, Math.min(100, prev.potassium + (Math.random() - 0.5) * 1.8)),
        soilTemperature: Math.max(0, prev.soilTemperature + (Math.random() - 0.5) * 0.3),
      }));
      
      // Simulate incubation progress
      setIncubationStatus(prev => {
        if (!prev.isIncubating) return prev;
        
        const newDaysRemaining = Math.max(0, prev.daysRemaining - 0.01);
        return {
          ...prev,
          daysRemaining: newDaysRemaining,
          temperature: prev.targetTemperature + (Math.random() - 0.5) * 0.5,
          humidity: prev.targetHumidity + (Math.random() - 0.5) * 2,
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const toggleIncubation = () => {
    setIncubationStatus(prev => ({
      ...prev,
      isIncubating: !prev.isIncubating
    }));
  };

  const resetIncubation = () => {
    setIncubationStatus(prev => ({
      ...prev,
      daysRemaining: 21,
      temperature: prev.targetTemperature,
      humidity: prev.targetHumidity,
    }));
  };

  // Generate CSV content for environmental data report
  const generateEnvironmentalReport = () => {
    const headers = ['Timestamp', 'Soil Moisture (%)', 'Air Temperature (°C)', 'Humidity (%)', 'Water Level (%)', 'Soil pH', 'Soil Temperature (°C)', 'Nitrogen (%)', 'Phosphorus (%)', 'Potassium (%)'];
    const data = [
      new Date().toLocaleString(),
      sensorData.soilMoisture.toFixed(2),
      sensorData.temperature.toFixed(2),
      sensorData.humidity.toFixed(2),
      sensorData.waterLevel.toFixed(2),
      sensorData.soilPh.toFixed(2),
      sensorData.soilTemperature.toFixed(2),
      sensorData.nitrogen.toFixed(2),
      sensorData.phosphorus.toFixed(2),
      sensorData.potassium.toFixed(2)
    ];
    
    return [headers.join(','), data.join(',')].join('\n');
  };

  // Generate CSV content for incubation report
  const generateIncubationReport = () => {
    const headers = ['Timestamp', 'Incubator Temperature (°C)', 'Humidity (%)', 'Eggs Count', 'Days Remaining', 'Status'];
    const data = [
      new Date().toLocaleString(),
      incubationStatus.temperature.toFixed(2),
      incubationStatus.humidity.toFixed(2),
      incubationStatus.eggsCount,
      incubationStatus.daysRemaining.toFixed(2),
      incubationStatus.isIncubating ? 'Running' : 'Stopped'
    ];
    
    return [headers.join(','), data.join(',')].join('\n');
  };

  // Generate CSV content for system status report
  const generateSystemReport = () => {
    const headers = ['Timestamp', 'Irrigation Status', 'Smart Light Status', 'Auto Mode', 'Power Usage (W)'];
    const data = [
      new Date().toLocaleString(),
      systemStatus.irrigation,
      systemStatus.smartLight,
      systemStatus.autoMode,
      sensorData.powerUsage.toFixed(2)
    ];
    
    return [headers.join(','), data.join(',')].join('\n');
  };

  // Download CSV file
  const downloadCSV = (csvContent: string, filename: string) => {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Download environmental report
  const downloadEnvironmentalReport = () => {
    const csvContent = generateEnvironmentalReport();
    downloadCSV(csvContent, 'environmental_data');
  };

  // Download incubation report
  const downloadIncubationReport = () => {
    const csvContent = generateIncubationReport();
    downloadCSV(csvContent, 'incubation_status');
  };

  // Download system report
  const downloadSystemReport = () => {
    const csvContent = generateSystemReport();
    downloadCSV(csvContent, 'system_status');
  };

  // Download all reports as a single file
  const downloadAllReports = () => {
    const environmentalData = generateEnvironmentalReport().split('\n');
    const incubationData = generateIncubationReport().split('\n');
    const systemData = generateSystemReport().split('\n');
    
    const combinedContent = [
      'ENVIRONMENTAL DATA REPORT',
      ...environmentalData,
      '',
      'INCUBATION STATUS REPORT',
      ...incubationData,
      '',
      'SYSTEM STATUS REPORT',
      ...systemData
    ].join('\n');
    
    downloadCSV(combinedContent, 'all_reports');
  };

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Environmental Sensors */}
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Environmental Monitoring</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <SensorCard
            title="Soil Moisture"
            value={`${sensorData.soilMoisture.toFixed(0)}%`}
            icon={Droplets}
            color="blue"
            percentage={sensorData.soilMoisture}
          />
          <SensorCard
            title="Air Temperature"
            value={`${sensorData.temperature.toFixed(1)}°C`}
            icon={Thermometer}
            color="green"
            percentage={75}
          />
          <SensorCard
            title="Humidity"
            value={`${sensorData.humidity.toFixed(0)}%`}
            icon={Cloud}
            color="blue"
            percentage={sensorData.humidity}
          />
          <SensorCard
            title="Water Level"
            value={`${sensorData.waterLevel.toFixed(0)}%`}
            icon={Gauge}
            color="green"
            percentage={sensorData.waterLevel}
          />
        </div>
      </div>

      {/* Soil Analysis */}
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Soil Analysis</h3>
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          <SoilSensorCard
            soilData={{
              soilPh: sensorData.soilPh,
              nitrogen: sensorData.nitrogen,
              phosphorus: sensorData.phosphorus,
              potassium: sensorData.potassium,
              soilType: sensorData.soilType,
              soilTemperature: sensorData.soilTemperature,
            }}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Beaker className="w-6 h-6 text-amber-600" />
                <h4 className="text-lg font-semibold text-gray-800">Soil Type</h4>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-amber-700 mb-2">{sensorData.soilType}</p>
              <p className="text-sm text-amber-600">Optimal for most crops</p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 sm:p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Thermometer className="w-6 h-6 text-orange-600" />
                <h4 className="text-lg font-semibold text-gray-800">Soil Temp</h4>
              </div>
              <p className="text-xl sm:text-2xl font-bold text-orange-700 mb-2">{sensorData.soilTemperature.toFixed(1)}°C</p>
              <p className="text-sm text-orange-600">Good for growth</p>
            </div>
          </div>
        </div>
      </div>

      {/* Security & Power */}
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Security & Power</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <SensorCard
            title="Soil Moisture"
            value={`${sensorData.soilMoisture.toFixed(0)}%`}
            icon={Droplets}
            color="blue"
            percentage={sensorData.soilMoisture}
          />
          <SensorCard
            title="Temperature"
            value={`${sensorData.temperature.toFixed(1)}°C`}
            icon={Thermometer}
            color="green"
            percentage={75}
          />
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 sm:p-6 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <Settings className="w-6 h-6 text-green-600" />
              <h3 className="text-lg font-semibold text-gray-800">System Status</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Irrigation:</span>
                <span className="font-semibold text-green-600">{systemStatus.irrigation}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Smart Light:</span>
                <span className="font-semibold text-gray-500">{systemStatus.smartLight}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Auto Mode:</span>
                <span className="font-semibold text-green-600">{systemStatus.autoMode}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Egg Incubation Status & Control */}
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Egg Incubation</h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Incubation Status Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 sm:p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Thermometer className="w-6 h-6 text-amber-600" />
                <h4 className="text-lg font-semibold text-gray-800">Temperature</h4>
              </div>
              <p className="text-2xl font-bold text-amber-700 mb-2">{incubationStatus.temperature.toFixed(1)}°C</p>
              <p className="text-sm text-amber-600">Target: {incubationStatus.targetTemperature.toFixed(1)}°C</p>
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 sm:p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Cloud className="w-6 h-6 text-blue-600" />
                <h4 className="text-lg font-semibold text-gray-800">Humidity</h4>
              </div>
              <p className="text-2xl font-bold text-blue-700 mb-2">{incubationStatus.humidity.toFixed(0)}%</p>
              <p className="text-sm text-blue-600">Target: {incubationStatus.targetHumidity}%</p>
            </div>
          </div>
          
          {/* Incubation Progress */}
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 sm:p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Egg className="w-6 h-6 text-purple-600" />
              <h4 className="text-lg font-semibold text-gray-800">Incubation Progress</h4>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600">Eggs</span>
                  <span className="font-semibold text-gray-800">{incubationStatus.eggsCount}</span>
                </div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600">Days Remaining</span>
                  <span className="font-semibold text-gray-800">{incubationStatus.daysRemaining.toFixed(1)} of 21</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
                  <div 
                    className="bg-purple-600 h-2.5 rounded-full" 
                    style={{ width: `${((21 - incubationStatus.daysRemaining) / 21) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2 pt-2">
                <Power className={`w-5 h-5 ${incubationStatus.isIncubating ? 'text-green-600' : 'text-red-600'}`} />
                <span className="text-gray-600">
                  Status: <span className={`font-semibold ${incubationStatus.isIncubating ? 'text-green-600' : 'text-red-600'}`}>
                    {incubationStatus.isIncubating ? 'Running' : 'Stopped'}
                  </span>
                </span>
              </div>
            </div>
          </div>
          
          {/* Incubation Controls */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Settings className="w-6 h-6 text-gray-600" />
              <h4 className="text-lg font-semibold text-gray-800">Controls</h4>
            </div>
            <div className="space-y-4">
              <button
                onClick={toggleIncubation}
                className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all ${
                  incubationStatus.isIncubating 
                    ? 'bg-red-100 hover:bg-red-200 text-red-700' 
                    : 'bg-green-100 hover:bg-green-200 text-green-700'
                }`}
              >
                {incubationStatus.isIncubating ? (
                  <>
                    <Pause className="w-5 h-5" />
                    <span className="font-semibold">Stop Incubation</span>
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    <span className="font-semibold">Start Incubation</span>
                  </>
                )}
              </button>
              
              <button
                onClick={resetIncubation}
                className="w-full flex items-center justify-center space-x-2 py-3 px-4 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-all"
              >
                <RotateCcw className="w-5 h-5" />
                <span className="font-semibold">Reset Cycle</span>
              </button>
              
              <div className="pt-2 text-sm text-gray-500">
                <p>Egg incubation requires precise temperature (37.5°C) and humidity (75%) control for optimal hatching results.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div>
        <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Download Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Environmental Data Report */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200">
            <div className="flex items-center space-x-3 mb-3">
              <Droplets className="w-6 h-6 text-blue-600" />
              <h4 className="text-md font-semibold text-gray-800">Environmental</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">Soil, temperature, humidity data</p>
            <button
              onClick={downloadEnvironmentalReport}
              className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg transition-all text-sm"
            >
              <Download className="w-4 h-4" />
              <span className="font-medium">Download CSV</span>
            </button>
          </div>

          {/* Incubation Report */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200">
            <div className="flex items-center space-x-3 mb-3">
              <Egg className="w-6 h-6 text-amber-600" />
              <h4 className="text-md font-semibold text-gray-800">Incubation</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">Egg incubation status and progress</p>
            <button
              onClick={downloadIncubationReport}
              className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-amber-100 hover:bg-amber-200 text-amber-700 rounded-lg transition-all text-sm"
            >
              <Download className="w-4 h-4" />
              <span className="font-medium">Download CSV</span>
            </button>
          </div>

          {/* System Status Report */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200">
            <div className="flex items-center space-x-3 mb-3">
              <Settings className="w-6 h-6 text-green-600" />
              <h4 className="text-md font-semibold text-gray-800">System Status</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">Irrigation, power usage, settings</p>
            <button
              onClick={downloadSystemReport}
              className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg transition-all text-sm"
            >
              <Download className="w-4 h-4" />
              <span className="font-medium">Download CSV</span>
            </button>
          </div>

          {/* All Reports */}
          <div className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition-all duration-200 md:col-span-2 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-3">
              <FileText className="w-6 h-6 text-purple-600" />
              <h4 className="text-md font-semibold text-gray-800">All Reports</h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">Complete data package with all metrics</p>
            <button
              onClick={downloadAllReports}
              className="w-full flex items-center justify-center space-x-2 py-2 px-3 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-all text-sm"
            >
              <Download className="w-4 h-4" />
              <span className="font-medium">Download All CSV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;