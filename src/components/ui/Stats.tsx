import React from 'react';
import { motion } from 'framer-motion';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  ArcElement,
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  Filler
} from 'chart.js';
import { Line, Doughnut } from 'react-chartjs-2';
import { salesData, topProducts } from '../../data/stats';

// Enregistrement des composants Chart.js nécessaires
ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  ArcElement,
  Title, 
  Tooltip, 
  Legend,
  Filler
);

const Stats: React.FC = () => {
  // Configuration du graphique de ventes
  const salesChartData = {
    labels: salesData.map(data => data.date),
    datasets: [
      {
        label: 'Ventes (€)',
        data: salesData.map(data => data.amount),
        borderColor: '#FF6F00',
        backgroundColor: 'rgba(255, 111, 0, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#FF6F00',
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const salesChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        padding: 10,
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#FF6F00',
        borderWidth: 1,
        callbacks: {
          label: function(context: any) {
            return `${context.parsed.y} €`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#666'
        }
      },
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          color: '#666',
          callback: function(value: any) {
            return value + ' €';
          }
        }
      }
    },
    elements: {
      line: {
        tension: 0.4
      },
      point: {
        hitRadius: 10
      }
    }
  };

  // Configuration du graphique des produits populaires
  const popularProductsData = {
    labels: topProducts.map(product => product.name),
    datasets: [
      {
        data: topProducts.map(product => product.count),
        backgroundColor: topProducts.map(product => product.color),
        borderColor: '#ffffff',
        borderWidth: 2,
        hoverOffset: 15
      }
    ]
  };

  const popularProductsOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: '#333',
          font: {
            size: 12,
            family: 'Inter, sans-serif'
          },
          padding: 15
        }
      }
    },
    cutout: '65%',
    animation: {
      animateRotate: true,
      animateScale: true
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const stats = [
    { value: '25K+', label: 'Clients satisfaits' },
    { value: '150+', label: 'Produits différents' },
    { value: '4.9', label: 'Note moyenne' },
    { value: '12', label: 'Années d\'expertise' },
  ];

  return (
    <section className="py-16 bg-[#FFFBF3]">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#FF6F00] font-medium">Nos performances</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Pain&amp;Délices en chiffres</h2>
          <div className="w-24 h-1 bg-[#FF6F00] mx-auto"></div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="bg-white p-6 rounded-lg shadow-md text-center"
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
            >
              <h3 className="text-3xl font-bold text-[#FF6F00] mb-2">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div 
            className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold mb-4">Ventes hebdomadaires</h3>
            <div className="h-[300px]">
              <Line data={salesChartData} options={salesChartOptions as any} />
            </div>
          </motion.div>

          <motion.div 
            className="bg-white p-6 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4">Produits populaires</h3>
            <div className="h-[300px] flex items-center justify-center">
              <Doughnut data={popularProductsData} options={popularProductsOptions as any} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
