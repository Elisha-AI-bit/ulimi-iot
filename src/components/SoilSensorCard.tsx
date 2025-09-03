import React from 'react';
import { Beaker, Thermometer, Leaf, TestTube } from 'lucide-react';

interface SoilSensorCardProps {
  soilData: {
    soilPh: number;
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    soilType: string;
    soilTemperature: number;
  };
}

const SoilSensorCard: React.FC<SoilSensorCardProps> = ({ soilData }) => {
  const getPhStatus = (ph: number) => {
    if (ph < 6.0) return { status: 'Acidic', color: 'text-red-600', bg: 'bg-red-50' };
    if (ph > 7.5) return { status: 'Alkaline', color: 'text-blue-600', bg: 'bg-blue-50' };
    return { status: 'Optimal', color: 'text-green-600', bg: 'bg-green-50' };
  };

  const getNutrientLevel = (value: number) => {
    if (value < 30) return { level: 'Low', color: 'text-red-600' };
    if (value > 70) return { level: 'High', color: 'text-blue-600' };
    return { level: 'Good', color: 'text-green-600' };
  };

  const phStatus = getPhStatus(soilData.soilPh);
  const nitrogenStatus = getNutrientLevel(soilData.nitrogen);
  const phosphorusStatus = getNutrientLevel(soilData.phosphorus);
  const potassiumStatus = getNutrientLevel(soilData.potassium);

  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-6">
      {/* pH and Soil Type */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-md transition-all duration-200">
        <div className="flex items-center space-x-3 mb-4 sm:mb-6">
          <div className="bg-purple-100 p-2 rounded-lg">
            <Beaker className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800">Soil Chemistry</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className={`${phStatus.bg} border border-gray-200 rounded-lg p-3 sm:p-4`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm font-medium">pH Level</span>
              <span className={`text-xs font-semibold ${phStatus.color}`}>{phStatus.status}</span>
            </div>
            <p className="text-xl sm:text-2xl font-bold text-gray-800">{soilData.soilPh.toFixed(1)}</p>
            <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((soilData.soilPh - 4) / 6) * 100}%` }}
              />
            </div>
          </div>
          
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Leaf className="w-4 h-4 text-green-600" />
              <span className="text-gray-600 text-sm font-medium">Soil Type</span>
            </div>
            <p className="text-lg sm:text-xl font-bold text-gray-800">{soilData.soilType}</p>
            <div className="flex items-center space-x-2 mt-2">
              <Thermometer className="w-3 h-3 text-orange-500" />
              <span className="text-sm text-gray-600">{soilData.soilTemperature.toFixed(1)}°C</span>
            </div>
          </div>
        </div>
      </div>

      {/* NPK Nutrients */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 sm:p-6 hover:shadow-md transition-all duration-200">
        <div className="flex items-center space-x-3 mb-4 sm:mb-6">
          <div className="bg-green-100 p-2 rounded-lg">
            <TestTube className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-800">NPK Nutrients</h3>
        </div>
        
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600 text-sm sm:text-base font-medium">Nitrogen (N)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg font-bold text-gray-800">{soilData.nitrogen}%</span>
              <span className={`text-xs font-semibold ${nitrogenStatus.color}`}>
                {nitrogenStatus.level}
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${soilData.nitrogen}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-orange-500 rounded-full"></div>
              <span className="text-gray-600 text-sm sm:text-base font-medium">Phosphorus (P)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg font-bold text-gray-800">{soilData.phosphorus}%</span>
              <span className={`text-xs font-semibold ${phosphorusStatus.color}`}>
                {phosphorusStatus.level}
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-orange-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${soilData.phosphorus}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-500 rounded-full"></div>
              <span className="text-gray-600 text-sm sm:text-base font-medium">Potassium (K)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg font-bold text-gray-800">{soilData.potassium}%</span>
              <span className={`text-xs font-semibold ${potassiumStatus.color}`}>
                {potassiumStatus.level}
              </span>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${soilData.potassium}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SoilSensorCard;