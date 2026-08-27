document.addEventListener('DOMContentLoaded', () => {
  // 1. Property Table Data
  const properties = [
    {
      id: 1,
      name: 'Modern Luxury Villa',
      location: 'Bangalore, KA',
      price: '₹ 2,45,00,000',
      status: 'For Sale',
      statusClass: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 2,
      name: '2BHK Apartment',
      location: 'Mumbai, MH',
      price: '₹ 85,00,000',
      status: 'For Sale',
      statusClass: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 3,
      name: 'Beachside Villa',
      location: 'Goa, GA',
      price: '₹ 3,10,00,000',
      status: 'For Rent',
      statusClass: 'badge-rent',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 4,
      name: '3BHK Apartment',
      location: 'Pune, MH',
      price: '₹ 1,20,00,000',
      status: 'For Sale',
      statusClass: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=150&q=80'
    },
    {
      id: 5,
      name: 'Luxury Penthouse',
      location: 'Delhi, DL',
      price: '₹ 4,75,00,000',
      status: 'For Sale',
      statusClass: 'badge-sale',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=150&q=80'
    }
  ];

  // Render Table
  const tableBody = document.getElementById('propertyTableBody');
  if (tableBody) {
    tableBody.innerHTML = properties.map(prop => `
      <tr>
        <td>
          <div class="prop-cell">
            <img src="${prop.image}" alt="${prop.name}" class="prop-thumb" />
            <span class="prop-title">${prop.name}</span>
          </div>
        </td>
        <td>
          <div class="location-cell">
            <i class="fa-regular fa-compass"></i>
            <span>${prop.location}</span>
          </div>
        </td>
        <td><span class="price-cell">${prop.price}</span></td>
        <td><span class="badge ${prop.statusClass}">${prop.status}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-icon edit" title="Edit"><i class="fa-solid fa-pencil"></i></button>
            <button class="btn-icon delete" title="Delete"><i class="fa-regular fa-trash-can"></i></button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  // 2. Recent Inquiries Data
  const inquiries = [
    { initial: 'A', name: 'Ankit Verma', prop: 'Modern Luxury Villa', time: '2m ago' },
    { initial: 'P', name: 'Priya Singh', prop: '2BHK Apartment', time: '15m ago' },
    { initial: 'S', name: 'Sandeep Kumar', prop: 'Beachside Villa', time: '1h ago' },
    { initial: 'R', name: 'Rahul Mehta', prop: '3BHK Apartment', time: '2h ago' },
    { initial: 'N', name: 'Neha Agarwal', prop: 'Luxury Penthouse', time: '3h ago' }
  ];

  // Render Inquiries
  const inquiriesList = document.getElementById('inquiriesList');
  if (inquiriesList) {
    inquiriesList.innerHTML = inquiries.map(item => `
      <div class="inquiry-item">
        <div class="inquiry-left">
          <div class="inquiry-avatar">${item.initial}</div>
          <div class="inquiry-info">
            <h4>${item.name}</h4>
            <p>${item.prop}</p>
          </div>
        </div>
        <span class="inquiry-time">${item.time}</span>
      </div>
    `).join('');
  }

  // 3. Property Views Smooth Line Chart (Chart.js)
  const chartCtx = document.getElementById('viewsChart');
  if (chartCtx) {
    const ctx = chartCtx.getContext('2d');
    
    // Gradient fill under the line
    const gradient = ctx.createLinearGradient(0, 0, 0, 180);
    gradient.addColorStop(0, 'rgba(2, 86, 234, 0.2)');
    gradient.addColorStop(1, 'rgba(2, 86, 234, 0.0)');

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['May 1', 'May 7', 'May 14', 'May 21', 'May 28'],
        datasets: [{
          data: [100, 200, 240, 310, 370],
          borderColor: '#0256ea',
          borderWidth: 2.5,
          pointBackgroundColor: '#0256ea',
          pointRadius: 3,
          tension: 0.45,
          fill: true,
          backgroundColor: gradient
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0f172a',
            padding: 8,
            titleFont: { size: 11 },
            bodyFont: { size: 11 }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#94a3b8', font: { size: 10 } }
          },
          y: {
            min: 0,
            max: 400,
            ticks: {
              stepSize: 100,
              color: '#94a3b8',
              font: { size: 10 }
            },
            grid: { color: '#f1f5f9' }
          }
        }
      }
    });
  }
});