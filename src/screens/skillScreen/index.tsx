import React from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { styles } from './style';
import Capa from '../../../assets/WhatsApp Image 2025-09-12 at 20.11.59.jpeg';

type SkillScreenProps = {
  onGoBack: () => void;
};

const skills = [
	{ name: 'HTML', label: 'Estrutura', badge: 'H', accent: '#e34c26' },
	{ name: 'CSS', label: 'Estilo', badge: 'C', accent: '#2965f1' },
	{ name: 'React', label: 'Interface', badge: 'R', accent: '#61dafb' },
  { name: 'Node', label: 'Backend', badge: 'N', accent: '#2b6f3e' },
  { name: 'TypeScript', label: 'Tipagem', badge: 'TS', accent: '#2b5fb8' },
  { name: 'JavaScript', label: 'Frontend', badge: 'JS', accent: '#c9a227' },
  { name: 'API', label: 'Integrações', badge: 'A', accent: '#6b4dd6' },
  { name: 'React Native', label: 'Mobile', badge: 'RN', accent: '#167c80' },
];

export function skillScreen({ onGoBack }: SkillScreenProps) {
	return (
		<ScrollView contentContainerStyle={styles.container}>
			<Image style={styles.image} source={Capa} />

			<Text style={styles.title}>Skills</Text>
			<Text style={styles.description}>Aqui estão minhas experiências e habilidades.</Text>

			<View style={styles.skillsGrid}>
				{skills.map((skill) => (
					<View key={skill.name} style={styles.skillCard}>
						<View style={[styles.skillBadge, { backgroundColor: skill.accent }]}>
							<Text style={styles.skillBadgeText}>{skill.badge}</Text>
						</View>
						<Text style={styles.skillName}>{skill.name}</Text>
						<Text style={styles.skillLabel}>{skill.label}</Text>
					</View>
				))}
			</View>

			<Pressable style={styles.navButton} onPress={onGoBack}>
				<Text style={styles.navButtonText}>Voltar</Text>
			</Pressable>
		</ScrollView>
	);
}
