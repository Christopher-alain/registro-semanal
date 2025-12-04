// Datos detallados de Chris
const chrisDetailedData = {
    monday: {
        dayName: "Lunes",
        consumptions: [
            {
                time: "6:30",
                description: "Licuado de plátano",
                beverage: "smoothie",
                amount: 500,
                unit: "ml"
            },
            {
                time: "9:20",
                description: "Lata de Monster",
                beverage: "energy",
                amount: 473,
                unit: "ml"
            },
            {
                time: "11:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "13:30",
                description: "3 vasos de agua",
                beverage: "water",
                amount: 450, // 3 x 150ml
                unit: "ml"
            },
            {
                time: "17:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "22:00",
                description: "Taza de café",
                beverage: "coffee",
                amount: 250,
                unit: "ml"
            }
        ],
        total: 1973
    },
    
    tuesday: {
        dayName: "Martes",
        consumptions: [
            {
                time: "6:30",
                description: "Licuado de plátano",
                beverage: "smoothie",
                amount: 500,
                unit: "ml"
            },
            {
                time: "11:18",
                description: "Medio litro de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "13:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "15:30",
                description: "3 vasos de agua",
                beverage: "water",
                amount: 450, // 3 x 150ml
                unit: "ml"
            },
            {
                time: "17:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "22:00",
                description: "Taza de café",
                beverage: "coffee",
                amount: 250,
                unit: "ml"
            }
        ],
        total: 2000
    },
    
    wednesday: {
        dayName: "Miércoles",
        consumptions: [
            {
                time: "6:30",
                description: "Licuado de plátano",
                beverage: "smoothie",
                amount: 500,
                unit: "ml"
            },
            {
                time: "11:18",
                description: "Medio litro de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "13:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "15:00",
                description: "Lata de Monster",
                beverage: "energy",
                amount: 473,
                unit: "ml"
            },
            {
                time: "17:30",
                description: "3 vasos de agua",
                beverage: "water",
                amount: 450, // 3 x 150ml
                unit: "ml"
            },
            {
                time: "22:00",
                description: "Taza de café",
                beverage: "coffee",
                amount: 250,
                unit: "ml"
            }
        ],
        total: 2323
    },
    
    thursday: {
        dayName: "Jueves",
        consumptions: [
            {
                time: "6:30",
                description: "Licuado de plátano",
                beverage: "smoothie",
                amount: 500,
                unit: "ml"
            },
            {
                time: "11:18",
                description: "Medio litro de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "13:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "15:00",
                description: "2 latas de Monster",
                beverage: "energy",
                amount: 946, // 2 x 473ml
                unit: "ml"
            },
            {
                time: "17:30",
                description: "3 vasos de agua",
                beverage: "water",
                amount: 450, // 3 x 150ml
                unit: "ml"
            },
            {
                time: "22:00",
                description: "Taza de café",
                beverage: "coffee",
                amount: 250,
                unit: "ml"
            }
        ],
        total: 2796
    },
    
    friday: {
        dayName: "Viernes",
        consumptions: [
            {
                time: "9:30",
                description: "Café capuchino",
                beverage: "coffee",
                amount: 350,
                unit: "ml"
            },
            {
                time: "12:00",
                description: "Lata de Monster",
                beverage: "energy",
                amount: 473,
                unit: "ml"
            },
            {
                time: "15:40",
                description: "Lata de cerveza",
                beverage: "beer",
                amount: 473,
                unit: "ml"
            },
            {
                time: "17:00",
                description: "3 vasos de agua de Jamaica",
                beverage: "water",
                amount: 750, // 3 x 250ml
                unit: "ml"
            }
        ],
        total: 2046
    },
    
    saturday: {
        dayName: "Sábado",
        consumptions: [
            {
                time: "8:30",
                description: "Licuado de plátano",
                beverage: "smoothie",
                amount: 500,
                unit: "ml"
            },
            {
                time: "12:00",
                description: "Medio litro de pulque de nuez",
                beverage: "pulque",
                amount: 500,
                unit: "ml"
            },
            {
                time: "13:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "13:30",
                description: "3 vasos de agua",
                beverage: "water",
                amount: 450, // 3 x 150ml
                unit: "ml"
            },
            {
                time: "16:00",
                description: "4 vasos de agua",
                beverage: "water",
                amount: 600, // 4 x 150ml
                unit: "ml"
            },
            {
                time: "22:00",
                description: "Taza de café",
                beverage: "coffee",
                amount: 250,
                unit: "ml"
            }
        ],
        total: 2450
    },
    
    sunday: {
        dayName: "Domingo",
        consumptions: [
            {
                time: "6:30",
                description: "Licuado de plátano",
                beverage: "smoothie",
                amount: 500,
                unit: "ml"
            },
            {
                time: "12:10",
                description: "Medio litro de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "13:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "14:00",
                description: "2 vasos de agua",
                beverage: "water",
                amount: 500, // 2 x 250ml
                unit: "ml"
            },
            {
                time: "17:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 150,
                unit: "ml"
            },
            {
                time: "22:00",
                description: "Taza de café",
                beverage: "coffee",
                amount: 250,
                unit: "ml"
            }
        ],
        total: 2050
    }
};

// Datos detallados de Rafa
const rafaDetailedData = {
    monday: {
        dayName: "Lunes",
        consumptions: [
            {
                time: "6:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "8:30",
                description: "Café",
                beverage: "coffee",
                amount: 300,
                unit: "ml"
            },
            {
                time: "10:30",
                description: "Botella de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            },
            {
                time: "14:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 400,
                unit: "ml"
            },
            {
                time: "16:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "21:00",
                description: "Botella de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            }
        ],
        total: 3700
    },
    
    tuesday: {
        dayName: "Martes",
        consumptions: [
            {
                time: "6:30",
                description: "Café",
                beverage: "coffee",
                amount: 300,
                unit: "ml"
            },
            {
                time: "12:30",
                description: "Botella de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "16:00",
                description: "2 vasos de agua",
                beverage: "water",
                amount: 800, // 2 x 400ml
                unit: "ml"
            },
            {
                time: "18:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 400,
                unit: "ml"
            },
            {
                time: "20:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            }
        ],
        total: 3000
    },
    
    wednesday: {
        dayName: "Miércoles",
        consumptions: [
            {
                time: "6:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "8:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "12:30",
                description: "Botella de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            },
            {
                time: "16:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "17:30",
                description: "3 vasos de agua",
                beverage: "water",
                amount: 1200, // 3 x 400ml
                unit: "ml"
            },
            {
                time: "20:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            }
        ],
        total: 4200
    },
    
    thursday: {
        dayName: "Jueves",
        consumptions: [
            {
                time: "9:30",
                description: "Taza de café",
                beverage: "coffee",
                amount: 350,
                unit: "ml"
            },
            {
                time: "10:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "13:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "15:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "17:00",
                description: "2 vasos de agua",
                beverage: "water",
                amount: 1000, // 2 x 500ml
                unit: "ml"
            },
            {
                time: "23:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            }
        ],
        total: 3350
    },
    
    friday: {
        dayName: "Viernes",
        consumptions: [
            {
                time: "10:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "11:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "15:30",
                description: "Botella de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            },
            {
                time: "18:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 400,
                unit: "ml"
            },
            {
                time: "20:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "20:30",
                description: "Café",
                beverage: "coffee",
                amount: 300,
                unit: "ml"
            }
        ],
        total: 3200
    },
    
    saturday: {
        dayName: "Sábado",
        consumptions: [
            {
                time: "6:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "8:30",
                description: "Café",
                beverage: "coffee",
                amount: 300,
                unit: "ml"
            },
            {
                time: "10:30",
                description: "Botella de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            },
            {
                time: "14:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 400,
                unit: "ml"
            },
            {
                time: "16:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "21:00",
                description: "Botella de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            }
        ],
        total: 3700
    },
    
    sunday: {
        dayName: "Domingo",
        consumptions: [
            {
                time: "6:30",
                description: "Café",
                beverage: "coffee",
                amount: 300,
                unit: "ml"
            },
            {
                time: "12:30",
                description: "Botella de agua",
                beverage: "water",
                amount: 500,
                unit: "ml"
            },
            {
                time: "16:00",
                description: "2 vasos de agua",
                beverage: "water",
                amount: 800, // 2 x 400ml
                unit: "ml"
            },
            {
                time: "18:30",
                description: "Vaso de agua",
                beverage: "water",
                amount: 400,
                unit: "ml"
            },
            {
                time: "20:00",
                description: "Vaso de agua",
                beverage: "water",
                amount: 1000,
                unit: "ml"
            }
        ],
        total: 3000
    }
};

// Nombres de bebidas con iconos
const beverageIcons = {
    water: "fas fa-tint",
    coffee: "fas fa-mug-hot",
    smoothie: "fas fa-blender",
    energy: "fas fa-bolt",
    beer: "fas fa-beer",
    pulque: "fas fa-wine-bottle"
};

// Nombres completos de bebidas
const beverageNames = {
    water: "Agua",
    coffee: "Café",
    smoothie: "Licuado",
    energy: "Bebida Energética",
    beer: "Cerveza",
    pulque: "Pulque"
};

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    // Calcular totales
    const chrisTotal = calculateTotal(chrisDetailedData);
    const rafaTotal = calculateTotal(rafaDetailedData);
    
    // Actualizar totales en la interfaz
    document.getElementById('total-detailed-chris').textContent = formatMilliliters(chrisTotal);
    document.getElementById('total-detailed-rafa').textContent = formatMilliliters(rafaTotal);
    
    // Mostrar día inicial (lunes)
    showDayRecords('monday');
    
    // Configurar tabs de días
    setupDayTabs();
    
    // Calcular y mostrar resumen de bebidas
    showBeverageSummary();
});

// Calcular total de una persona
function calculateTotal(personData) {
    let total = 0;
    for (const day in personData) {
        total += personData[day].total;
    }
    return total;
}

// Formatear mililitros
function formatMilliliters(ml) {
    if (ml >= 1000) {
        return (ml / 1000).toFixed(1) + ' L';
    }
    return ml + ' ml';
}

// Mostrar registros de un día específico
function showDayRecords(day) {
    const container = document.getElementById('day-records');
    const chrisDay = chrisDetailedData[day];
    const rafaDay = rafaDetailedData[day];
    
    let html = '';
    
    // Registros de Chris
    html += `
        <div class="person-records chris">
            <div class="person-records-header chris-header">
                <h4><i class="fas fa-user"></i> Chris - ${chrisDay.dayName}</h4>
                <div class="person-day-total chris-total">
                    Total del día: ${formatMilliliters(chrisDay.total)}
                </div>
            </div>
            <div class="consumption-list">
    `;
    
    chrisDay.consumptions.forEach(item => {
        html += `
            <div class="consumption-item">
                <div class="consumption-time">
                    ${item.time}
                </div>
                <div class="consumption-details">
                    <div class="consumption-description">${item.description}</div>
                    <span class="consumption-beverage">
                        <i class="${beverageIcons[item.beverage]}"></i>
                        ${beverageNames[item.beverage]}
                    </span>
                </div>
                <div class="consumption-amount">
                    ${item.amount} ${item.unit}
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    // Registros de Rafa
    html += `
        <div class="person-records rafa">
            <div class="person-records-header rafa-header">
                <h4><i class="fas fa-user"></i> Rafa - ${rafaDay.dayName}</h4>
                <div class="person-day-total rafa-total">
                    Total del día: ${formatMilliliters(rafaDay.total)}
                </div>
            </div>
            <div class="consumption-list">
    `;
    
    rafaDay.consumptions.forEach(item => {
        html += `
            <div class="consumption-item">
                <div class="consumption-time">
                    ${item.time}
                </div>
                <div class="consumption-details">
                    <div class="consumption-description">${item.description}</div>
                    <span class="consumption-beverage">
                        <i class="${beverageIcons[item.beverage]}"></i>
                        ${beverageNames[item.beverage]}
                    </span>
                </div>
                <div class="consumption-amount">
                    ${item.amount} ${item.unit}
                </div>
            </div>
        `;
    });
    
    html += `
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}

// Configurar tabs de días
function setupDayTabs() {
    const tabs = document.querySelectorAll('.day-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remover clase active de todos los tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Agregar clase active al tab clickeado
            this.classList.add('active');
            // Mostrar registros del día seleccionado
            const day = this.dataset.day;
            showDayRecords(day);
        });
    });
}

// Mostrar resumen de bebidas
function showBeverageSummary() {
    const chrisBeverages = calculateBeverageSummary(chrisDetailedData);
    const rafaBeverages = calculateBeverageSummary(rafaDetailedData);
    
    showBeverageList('chris-beverages', chrisBeverages, calculateTotal(chrisDetailedData));
    showBeverageList('rafa-beverages', rafaBeverages, calculateTotal(rafaDetailedData));
}

// Calcular resumen de beb