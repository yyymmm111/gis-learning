/**
 * POI搜索工具模块
 * @module utils/poiSearch
 */

/**
 * 搜索指定范围内的POI
 * @param {Object} center - 中心点 {lng, lat}
 * @param {number} radius - 搜索半径（米）
 * @param {string} category - POI类别
 * @returns {Promise<Array>} POI列表
 */
export const searchPOI = async (center, radius, category) => {
  const response = await fetch(
    `/api/poi/search?lng=${center.lng}&lat=${center.lat}&radius=${radius}&category=${category}`
  )
  return response.json()
}

/**
 * 获取POI详情
 * @param {number} id - POI ID
 * @returns {Promise<Object>} POI详情
 */
export const getPOIDetail = async (id) => {
  const response = await fetch(`/api/poi/${id}`)
  return response.json()
}
