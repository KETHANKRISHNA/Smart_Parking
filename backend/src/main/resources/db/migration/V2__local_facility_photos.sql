-- Give every facility a photo that ships with the site (frontend/public/facilities).
-- Rows with no photo, or with a remote stock-photo link that can break or be blocked, get a bundled picture
-- chosen by category. Photos an admin set on purpose (any other URL or path) are left alone.
update parking_locations
set image_url = case category
    when 'HOSPITAL' then '/facilities/apollo-hospital.jpg'
    when 'MALL' then '/facilities/phoenix-mall.jpg'
    when 'RAILWAY_STATION' then '/facilities/railway-station.jpg'
    when 'AIRPORT' then '/facilities/airport-t1.jpg'
    when 'IT_PARK' then '/facilities/tech-park.jpg'
    when 'TOURIST_SPOT' then '/facilities/open-air-lot.jpg'
    when 'COMMERCIAL_HUB' then '/facilities/business-hub.jpg'
    else '/facilities/surface-lot.jpg'
end
where image_url is null
   or trim(image_url) = ''
   or image_url like 'https://images.unsplash.com/%';
